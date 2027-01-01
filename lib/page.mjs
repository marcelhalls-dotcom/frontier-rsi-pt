import { readFile } from "node:fs/promises";
import path from "node:path";

export async function getRankingForPage() {
  const file = path.join(process.cwd(), "public", "data", "ranking.json");
  return JSON.parse(await readFile(file, "utf8"));
}
