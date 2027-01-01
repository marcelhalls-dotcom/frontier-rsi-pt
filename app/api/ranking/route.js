import { ensureFreshRanking, loadRanking } from "../../../lib/store.mjs";

export const dynamic = "force-dynamic";

export async function GET() {
  await ensureFreshRanking();
  const snapshot = await loadRanking();
  return Response.json(snapshot, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
