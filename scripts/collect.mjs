import { ensureFreshRanking } from "../lib/store.mjs";

const force = process.argv.includes("--force");
const ifStale = process.argv.includes("--if-stale") || !force;

const result = await ensureFreshRanking({ force: force || !ifStale });
if (result.skipped) {
  console.log(`collect: skipped, last attempt still within 24h (${result.snapshot.coletadoEm})`);
  process.exit(0);
}
if (!result.ok) {
  console.error(`collect: failed, kept last good snapshot from ${result.snapshot.coletadoEm}`);
  console.error(result.error);
  process.exit(0);
}
const leader = result.snapshot.ranking[0];
console.log(
  `collect: ${result.snapshot.versao} ${result.snapshot.modelos} modelos; 1º ${leader.modelo} ${leader.nota}; ${result.snapshot.coletadoEm}`,
);
