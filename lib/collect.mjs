import { isPathAllowed } from "./robots.mjs";

export const SOURCE_ORIGIN = "https://frontier-rsi.org";
export const SOURCE_DATA_PATH = "/data.js";
export const SOURCE_DATA_URL = `${SOURCE_ORIGIN}${SOURCE_DATA_PATH}`;
export const USER_AGENT =
  "FrontierRSI-PT-Collector/1.0 (+https://www.gerenciamento.com.br; independent commentary; contato@gerenciamento.com.br)";
export const MIN_INTERVAL_MS = 24 * 60 * 60 * 1000;

const CATEGORY_MAP = {
  pretrain: "pretreino",
  posttrain: "posTreino",
  inference: "inferencia",
  kernels: "kernels",
};

function round2(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function mean(values) {
  if (!values.length) return null;
  return values.reduce((sum, n) => sum + n, 0) / values.length;
}

function mostCommon(values) {
  const counts = new Map();
  for (const value of values) {
    if (!value) continue;
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  let best = null;
  let bestCount = 0;
  for (const [value, count] of counts) {
    if (count > bestCount) {
      best = value;
      bestCount = count;
    }
  }
  return best;
}

export function parsePublicData(sourceText) {
  const trimmed = sourceText.trim();
  const match = trimmed.match(/^window\.FRSI\s*=\s*([\s\S]*?);?\s*$/);
  if (!match) {
    throw new Error("formato inesperado: o arquivo público não começa com o objeto de dados esperado");
  }
  let data;
  try {
    data = JSON.parse(match[1]);
  } catch {
    throw new Error("formato inesperado: o conteúdo público não é JSON válido");
  }
  if (!data || typeof data !== "object") {
    throw new Error("formato inesperado: objeto de dados ausente");
  }
  if (typeof data.version !== "string" || !data.version) {
    throw new Error("formato inesperado: versão ausente");
  }
  if (!Array.isArray(data.tasks) || data.tasks.length === 0) {
    throw new Error("formato inesperado: lista de tarefas ausente");
  }
  if (!data.models || typeof data.models !== "object") {
    throw new Error("formato inesperado: lista de modelos ausente");
  }
  return data;
}

export function buildRankingSnapshot(data, collectedAt = new Date()) {
  const categoryIds = new Set(Object.keys(CATEGORY_MAP));
  const taskCountByCategory = {
    pretreino: 0,
    posTreino: 0,
    inferencia: 0,
    kernels: 0,
  };

  const perModel = new Map();

  for (const task of data.tasks) {
    if (!task || typeof task !== "object") {
      throw new Error("formato inesperado: tarefa inválida");
    }
    const mapped = CATEGORY_MAP[task.category];
    if (!mapped || !categoryIds.has(task.category)) {
      throw new Error(`formato inesperado: categoria desconhecida (${String(task.category)})`);
    }
    taskCountByCategory[mapped] += 1;
    if (!Array.isArray(task.models) || task.models.length === 0) {
      throw new Error("formato inesperado: tarefa sem resultados de modelos");
    }
    for (const row of task.models) {
      if (!row || typeof row.model !== "string" || !row.model) {
        throw new Error("formato inesperado: resultado sem nome de modelo");
      }
      if (typeof row.avg !== "number" || !Number.isFinite(row.avg)) {
        throw new Error(`formato inesperado: nota inválida para ${row.model}`);
      }
      if (row.avg < 0 || row.avg > 150) {
        throw new Error(`formato inesperado: nota fora da escala 0–150 para ${row.model}`);
      }
      if (!perModel.has(row.model)) {
        perModel.set(row.model, {
          modelo: row.model,
          harnesses: [],
          esforcos: [],
          notas: [],
          porCategoria: {
            pretreino: [],
            posTreino: [],
            inferencia: [],
            kernels: [],
          },
        });
      }
      const entry = perModel.get(row.model);
      entry.notas.push(row.avg);
      entry.porCategoria[mapped].push(row.avg);
      if (typeof row.harness === "string") entry.harnesses.push(row.harness);
      if (typeof row.effort === "string") entry.esforcos.push(row.effort);
    }
  }

  const expectedTasks = data.tasks.length;
  const ranking = [];
  for (const entry of perModel.values()) {
    if (entry.notas.length !== expectedTasks) {
      throw new Error(`formato inesperado: ${entry.modelo} não tem nota em todas as tarefas`);
    }
    const meta = data.models[entry.modelo] ?? {};
    const overall = mean(entry.notas);
    ranking.push({
      modelo: entry.modelo,
      laboratorio: typeof meta.lab === "string" ? meta.lab : null,
      harness: mostCommon(entry.harnesses),
      esforco: mostCommon(entry.esforcos) ?? (typeof meta.default_effort === "string" ? meta.default_effort : null),
      nota: round2(overall),
      notasPorCategoria: {
        pretreino: round2(mean(entry.porCategoria.pretreino)),
        posTreino: round2(mean(entry.porCategoria.posTreino)),
        inferencia: round2(mean(entry.porCategoria.inferencia)),
        kernels: round2(mean(entry.porCategoria.kernels)),
      },
    });
  }

  ranking.sort((a, b) => b.nota - a.nota || a.modelo.localeCompare(b.modelo, "en"));
  ranking.forEach((row, index) => {
    row.posicao = index + 1;
  });

  if (ranking.length === 0) {
    throw new Error("formato inesperado: ranking vazio");
  }

  const stats = data.stats && typeof data.stats === "object" ? data.stats : {};

  return {
    fonte: {
      nome: "FrontierRSI",
      autor: "Abundant AI",
      url: SOURCE_ORIGIN,
      arquivo: SOURCE_DATA_URL,
    },
    versao: data.version,
    coletadoEm: collectedAt.toISOString(),
    ultimaTentativaEm: collectedAt.toISOString(),
    ultimaColetaOk: true,
    escalaMaxima: 150,
    tarefas: typeof stats.tasks === "number" ? stats.tasks : expectedTasks,
    modelos: ranking.length,
    ensaios: typeof stats.agent_trials === "number" ? stats.agent_trials : null,
    horasDeAgente: typeof stats.agent_hours === "number" ? stats.agent_hours : null,
    tarefasPorCategoria: taskCountByCategory,
    ranking,
  };
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: {
      "User-Agent": USER_AGENT,
      Accept: "text/plain, application/javascript, application/json;q=0.9, */*;q=0.1",
    },
    redirect: "follow",
  });
  return response;
}

export async function assertRobotsAllow() {
  const robotsUrl = `${SOURCE_ORIGIN}/robots.txt`;
  const response = await fetchText(robotsUrl);
  if (response.status === 404) return;
  if (!response.ok) {
    throw new Error(`não foi possível ler robots.txt (HTTP ${response.status})`);
  }
  const body = await response.text();
  if (!isPathAllowed(body, USER_AGENT, "/robots.txt")) {
    throw new Error("robots.txt impede a leitura do próprio arquivo de regras");
  }
  if (!isPathAllowed(body, USER_AGENT, SOURCE_DATA_PATH)) {
    throw new Error("robots.txt impede a leitura dos números públicos do ranking");
  }
}

export async function collectRanking(collectedAt = new Date()) {
  await assertRobotsAllow();
  const response = await fetchText(SOURCE_DATA_URL);
  if (!response.ok) {
    throw new Error(`falha ao ler os números públicos (HTTP ${response.status})`);
  }
  const text = await response.text();
  if (text.length > 2_000_000) {
    throw new Error("arquivo público maior do que o esperado");
  }
  const data = parsePublicData(text);
  return buildRankingSnapshot(data, collectedAt);
}

export function isFresh(isoDate, now = new Date()) {
  if (!isoDate) return false;
  const then = Date.parse(isoDate);
  if (!Number.isFinite(then)) return false;
  return now.getTime() - then < MIN_INTERVAL_MS;
}
