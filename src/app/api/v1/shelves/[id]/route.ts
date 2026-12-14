import { shelfEntries } from "@/lib/brain/detail";
import { brainError, etagForIndex, jsonBody, withBrain } from "@/lib/brain/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = { id: string };

export function GET(request: Request, context: { params: Promise<Params> }) {
  return withBrain(request, { cache: "name" }, async () => {
    if (request.headers.get("if-none-match") === etagForIndex()) return new Response(null, { status: 304 });
    const { id } = await context.params;
    const payload = shelfEntries(id);
    if (!payload) return brainError(404, "not_found", `Unknown shelf ${id}.`);
    return jsonBody(payload);
  });
}
