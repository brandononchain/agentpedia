import { readDatasetFile } from "@/lib/brain/datasets";
import { brainError, withBrain } from "@/lib/brain/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  return withBrain(request, { cache: "name" }, async () => {
    const { id } = await context.params;
    const file = readDatasetFile(id);
    if (!file) return brainError(404, "not_found", "Unknown dataset id.");
    return new Response(file.body, {
      status: 200,
      headers: {
        "content-type": "application/x-ndjson; charset=utf-8",
        "content-disposition": `attachment; filename="${file.file}"`,
        "x-dataset-count": String(file.count),
      },
    });
  });
}
