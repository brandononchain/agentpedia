import { buildContextPack, contextEtag } from "@/lib/brain/context";
import { brainError, jsonBody, withBrain } from "@/lib/brain/http";
import type { BrainGrade, BrainTier } from "@/lib/brain/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TIERS = new Set(["listed", "verified", "certified"]);
const GRADES = new Set(["A", "B", "C", "D"]);

type Body = {
  task?: string;
  domain?: string;
  shelf?: string;
  token_budget?: number;
  min_tier?: string;
  min_grade?: string;
  limit_skills?: number;
  limit_agents?: number;
};

export async function POST(request: Request) {
  return withBrain(request, { cache: "name", etag: false }, async () => {
    let body: Body;
    try {
      body = (await request.json()) as Body;
    } catch {
      return brainError(400, "invalid_request", "JSON body required.");
    }
    const task = typeof body.task === "string" ? body.task.trim() : "";
    if (!task) return brainError(400, "invalid_request", "task is required.");
    if (body.min_tier && !TIERS.has(body.min_tier)) {
      return brainError(400, "invalid_request", "min_tier must be listed, verified, or certified.");
    }
    if (body.min_grade && !GRADES.has(body.min_grade)) {
      return brainError(400, "invalid_request", "min_grade must be A, B, C, or D.");
    }
    const pack = await buildContextPack({
      task,
      domain: typeof body.domain === "string" ? body.domain.trim() || undefined : undefined,
      shelf: typeof body.shelf === "string" ? body.shelf.trim() || undefined : undefined,
      tokenBudget: typeof body.token_budget === "number" ? body.token_budget : undefined,
      minTier: (body.min_tier as BrainTier | undefined) || undefined,
      minGrade: (body.min_grade as Exclude<BrainGrade, "F"> | undefined) || undefined,
      limitSkills: typeof body.limit_skills === "number" ? body.limit_skills : undefined,
      limitAgents: typeof body.limit_agents === "number" ? body.limit_agents : undefined,
    });

    const ifNoneMatch = request.headers.get("if-none-match");
    const etag = contextEtag(pack);
    if (ifNoneMatch && ifNoneMatch === etag) {
      return new Response(null, { status: 304, headers: { etag, "cache-control": "public, s-maxage=300, stale-while-revalidate=300" } });
    }

    const response = jsonBody(pack);
    const headers = new Headers(response.headers);
    headers.set("etag", etag);
    headers.set("cache-control", "public, s-maxage=300, stale-while-revalidate=300");
    return new Response(response.body, { status: 200, headers });
  });
}
