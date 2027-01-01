import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { collectRanking, isFresh } from "../lib/collect.mjs";

const DATA_PATH = path.join(process.cwd(), "public", "data", "ranking.json");
const force = process.argv.includes("--force");

async function readCurrent() {
  try {
    return JSON.parse(await readFile(DATA_PATH, "utf8"));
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

const current = await readCurrent();
if (!force && current.ranking?.length && isFresh(current.ultimaTentativaEm)) {
  console.log(`collect: skipped, last attempt still within 24h (${current.coletadoEm})`);
  process.exit(0);
}

const attemptedAt = new Date();
try {
  const snapshot = await collectRanking(attemptedAt);
  snapshot.ultimaTentativaEm = attemptedAt.toISOString();
  snapshot.ultimaColetaOk = true;
  await writeFile(DATA_PATH, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
  const leader = snapshot.ranking[0];
  console.log(
    `collect: ${snapshot.versao} ${snapshot.modelos} modelos; 1º ${leader.modelo} ${leader.nota}; ${snapshot.coletadoEm}`,
  );
} catch (error) {
  if (!current.ranking?.length) {
    console.error("collect: failed and there is no previous good snapshot");
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
  const kept = {
    ...current,
    ultimaTentativaEm: attemptedAt.toISOString(),
    ultimaColetaOk: false,
  };
  await writeFile(DATA_PATH, `${JSON.stringify(kept, null, 2)}\n`, "utf8");
  console.error(`collect: failed, kept last good snapshot from ${current.coletadoEm}`);
  console.error(error instanceof Error ? error.message : error);
  process.exit(0);
}
