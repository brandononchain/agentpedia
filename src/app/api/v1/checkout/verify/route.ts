import { brainError, jsonBody } from "@/lib/brain/http";
import { verifyCheckoutOrder } from "@/lib/brain/checkout";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Body = {
  orderId?: string;
  txId?: string;
  /** Alias accepted for Solana. */
  signature?: string;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return brainError(400, "invalid_json", "Request body must be JSON.");
  }

  const orderId = body.orderId?.trim();
  const txId = (body.txId ?? body.signature)?.trim();
  if (!orderId || !txId) {
    return brainError(400, "invalid_body", "orderId and txId (or signature) are required.");
  }

  const result = await verifyCheckoutOrder(request, { orderId, txId });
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
      status: result.order.status,
      paidAt: result.order.paidAt ?? null,
    },
    creditBalance: result.creditBalance ?? null,
    /** Present only when a new key was minted. Shown once — never logged. */
    apiKey: result.apiKey ?? null,
    message: result.message,
  });
}
