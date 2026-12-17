import { getDataset } from "@/lib/brain/datasets";
import { brainError, jsonBody, withBrain } from "@/lib/brain/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  return withBrain(request, { cache: "name" }, async () => {
    const { id } = await context.params;
    const payload = getDataset(id);
    if (!payload) return brainError(404, "not_found", "Unknown dataset id.");
    return jsonBody(payload);
  });
}
