import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { collectRanking, isFresh } from "./collect.mjs";
import { sql } from "./db.mjs";

const SEED_PATH = path.join(process.cwd(), "public", "data", "ranking.json");
const STATE_ID = 1;

const memory = globalThis;

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

async function readSeed() {
  try {
    const raw = await readFile(SEED_PATH, "utf8");
    return JSON.parse(raw);
  } catch {
    return {
      fonte: {
        nome: "FrontierRSI",
        autor: "Abundant AI",
        url: "https://frontier-rsi.org",
      },
      versao: null,
      coletadoEm: null,
      ultimaTentativaEm: null,
      ultimaColetaOk: false,
      escalaMaxima: 150,
      ranking: [],
    };
  }
}

async function writeSeed(snapshot) {
  try {
    await writeFile(SEED_PATH, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
  } catch {
    // Published hosts discard disk writes; the database keeps the snapshot.
  }
}

async function readDbSnapshot() {
  try {
    const rows = await sql("select payload from ranking_store where id = $1", [STATE_ID]);
    return rows[0]?.payload ?? null;
  } catch {
    return null;
  }
}

async function writeDbSnapshot(snapshot) {
  await sql(
    `insert into ranking_store (id, payload, updated_at)
     values ($1, $2::jsonb, now())
     on conflict (id) do update set payload = excluded.payload, updated_at = now()`,
    [STATE_ID, JSON.stringify(snapshot)],
  );
}

async function readCollectorState() {
  try {
    const rows = await sql(
      "select last_attempt_at, last_success_at, last_error from collector_state where id = $1",
      [STATE_ID],
    );
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

async function writeCollectorState({ lastAttemptAt, lastSuccessAt, lastError }) {
  try {
    await sql(
      `insert into collector_state (id, last_attempt_at, last_success_at, last_error)
       values ($1, $2, $3, $4)
       on conflict (id) do update set
         last_attempt_at = excluded.last_attempt_at,
         last_success_at = excluded.last_success_at,
         last_error = excluded.last_error`,
      [STATE_ID, lastAttemptAt, lastSuccessAt, lastError],
    );
  } catch {
    // Keep going with the in-memory snapshot if the state table is unavailable.
  }
}

export async function loadRanking() {
  if (memory.rankingSnapshot) return clone(memory.rankingSnapshot);
  const fromDb = await readDbSnapshot();
  if (fromDb?.ranking?.length) {
    memory.rankingSnapshot = fromDb;
    return clone(fromDb);
  }
  const seed = await readSeed();
  memory.rankingSnapshot = seed;
  return clone(seed);
}

export async function ensureFreshRanking({ force = false } = {}) {
  if (memory.collecting) return memory.collecting;
  memory.collecting = (async () => {
    const current = await loadRanking();
    const state = await readCollectorState();
    const lastAttempt = state?.last_attempt_at
      ? new Date(state.last_attempt_at).toISOString()
      : current.ultimaTentativaEm;
    if (!force && current.ranking?.length && isFresh(lastAttempt)) {
      return { skipped: true, snapshot: current };
    }

    const attemptedAt = new Date();
    try {
      const snapshot = await collectRanking(attemptedAt);
      snapshot.ultimaTentativaEm = attemptedAt.toISOString();
      snapshot.ultimaColetaOk = true;
      memory.rankingSnapshot = snapshot;
      await writeDbSnapshot(snapshot);
      await writeSeed(snapshot);
      await writeCollectorState({
        lastAttemptAt: attemptedAt.toISOString(),
        lastSuccessAt: snapshot.coletadoEm,
        lastError: null,
      });
      return { skipped: false, snapshot, ok: true };
    } catch (error) {
      const kept = {
        ...current,
        ultimaTentativaEm: attemptedAt.toISOString(),
        ultimaColetaOk: false,
      };
      memory.rankingSnapshot = kept;
      await writeDbSnapshot(kept).catch(() => undefined);
      await writeCollectorState({
        lastAttemptAt: attemptedAt.toISOString(),
        lastSuccessAt: current.coletadoEm ?? null,
        lastError: error instanceof Error ? error.message : "falha desconhecida",
      });
      return {
        skipped: false,
        snapshot: kept,
        ok: false,
        error: error instanceof Error ? error.message : "falha desconhecida",
      };
    }
  })().finally(() => {
    memory.collecting = null;
  });
  return memory.collecting;
}

export function startCollectorLoop() {
  if (memory.collectorLoopStarted) return;
  memory.collectorLoopStarted = true;
  const tick = () => {
    ensureFreshRanking().catch(() => undefined);
  };
  tick();
  memory.collectorTimer = setInterval(tick, 60 * 60 * 1000);
  if (typeof memory.collectorTimer.unref === "function") memory.collectorTimer.unref();
}
