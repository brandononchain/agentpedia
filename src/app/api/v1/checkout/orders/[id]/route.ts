import { brainError, jsonBody } from "@/lib/brain/http";
import { getCheckoutOrder } from "@/lib/brain/checkout";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  const { id } = await params;
  const order = await getCheckoutOrder(id);
  if (!order) {
    return brainError(404, "order_not_found", "Unknown checkout order.");
  }
  return jsonBody({
    order: {
      id: order.id,
      kind: order.kind,
      packId: order.packId ?? null,
      auditId: order.auditId ?? null,
      network: order.network,
      label: order.label,
      usd: order.usd,
      credits: order.credits ?? null,
      expectedAtomic: order.expectedAtomic,
      status: order.status,
      createdAt: order.createdAt,
      expiresAt: order.expiresAt,
      paidAt: order.paidAt ?? null,
      hasTargetKey: Boolean(order.targetKeyHash),
      // Never expose targetKeyHash, creditedKeyHash, or tx internals beyond status.
    },
  });
}
