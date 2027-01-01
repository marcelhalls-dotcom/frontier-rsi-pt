import test from "node:test";
import assert from "node:assert/strict";
import { buildRankingSnapshot, parsePublicData } from "../lib/collect.mjs";

const fixture = {
  version: "v-test",
  stats: { tasks: 2, models: 2, agent_trials: 8, agent_hours: 10 },
  models: {
    "Modelo Alfa": { lab: "Lab A", default_effort: "max" },
    "Modelo Beta": { lab: "Lab B", default_effort: "high" },
  },
  tasks: [
    {
      category: "pretrain",
      models: [
        { model: "Modelo Alfa", harness: "Harness A", effort: "max", avg: 80 },
        { model: "Modelo Beta", harness: "Harness B", effort: "high", avg: 40 },
      ],
    },
    {
      category: "kernels",
      models: [
        { model: "Modelo Alfa", harness: "Harness A", effort: "max", avg: 100 },
        { model: "Modelo Beta", harness: "Harness B", effort: "high", avg: 50 },
      ],
    },
  ],
};

test("parsePublicData reads the public assignment", () => {
  const text = `window.FRSI = ${JSON.stringify(fixture)};\n`;
  const parsed = parsePublicData(text);
  assert.equal(parsed.version, "v-test");
});

test("parsePublicData rejects an unexpected format", () => {
  assert.throws(() => parsePublicData("const x = 1;"), /formato inesperado/);
});

test("buildRankingSnapshot averages task scores and keeps new models", () => {
  const snapshot = buildRankingSnapshot(fixture, new Date("2027-01-01T12:00:00.000Z"));
  assert.equal(snapshot.ranking[0].modelo, "Modelo Alfa");
  assert.equal(snapshot.ranking[0].nota, 90);
  assert.equal(snapshot.ranking[0].notasPorCategoria.pretreino, 80);
  assert.equal(snapshot.ranking[0].notasPorCategoria.kernels, 100);
  assert.equal(snapshot.ranking[1].modelo, "Modelo Beta");
  assert.equal(snapshot.versao, "v-test");
});
