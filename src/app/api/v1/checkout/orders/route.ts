import { brainError, jsonBody } from "@/lib/brain/http";
import { createCheckoutOrder, type CheckoutKind } from "@/lib/brain/checkout";
import type { CheckoutNetwork } from "@/lib/brain/usdc";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Body = {
  kind?: string;
  packId?: string;
  auditId?: string;
  network?: string;
  targetApiKey?: string | null;
  orgNote?: string | null;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return brainError(400, "invalid_json", "Request body must be JSON.");
  }

  const kind = body.kind as CheckoutKind | undefined;
  const network = body.network as CheckoutNetwork | undefined;
  if (!kind || !network) {
    return brainError(400, "invalid_body", "kind and network are required.");
  }

  const result = await createCheckoutOrder(request, {
    kind,
    packId: body.packId,
    auditId: body.auditId,
    network,
    targetApiKey: body.targetApiKey,
    orgNote: body.orgNote,
  });

  if (!result.ok) {
    return brainError(result.status, result.code, result.message);
  }

  return jsonBody({
    order: {
      id: result.order.id,
      kind: result.order.kind,
      packId: result.order.packId ?? null,
      auditId: result.order.auditId ?? null,
      network: result.order.network,
      label: result.order.label,
      usd: result.order.usd,
      credits: result.order.credits ?? null,
      expectedAtomic: result.order.expectedAtomic,
      status: result.order.status,
      createdAt: result.order.createdAt,
      expiresAt: result.order.expiresAt,
      hasTargetKey: Boolean(result.order.targetKeyHash),
    },
    payTo: result.payTo,
    amountUsdc: result.amountUsdc,
    instructions: result.instructions,
  });
}
