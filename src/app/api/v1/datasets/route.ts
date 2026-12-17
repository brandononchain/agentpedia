import { listDatasets } from "@/lib/brain/datasets";
import { brainError, jsonBody, withBrain } from "@/lib/brain/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET(request: Request) {
  return withBrain(request, { cache: "name" }, () => {
    const payload = listDatasets();
    if (!payload) return brainError(503, "datasets_unavailable", "Dataset exports are not built yet.");
    return jsonBody(payload);
  });
}
