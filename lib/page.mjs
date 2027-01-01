import { loadRanking } from "./store.mjs";

export async function getRankingForPage() {
  return loadRanking();
}
