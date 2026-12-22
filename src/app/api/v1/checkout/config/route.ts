import { jsonBody } from "@/lib/brain/http";
import { publicCheckoutConfig } from "@/lib/brain/checkout";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Public checkout config: packs, audit options, receiving addresses when configured. */
export function GET() {
  return jsonBody(publicCheckoutConfig());
}
