import { createHash, randomBytes } from "node:crypto";
import {
  AUDIT_OPTIONS,
  CREDIT_PACKS,
  ENTERPRISE_CONTACT,
  isAuditOption,
  isCreditPack,
  type AuditOptionId,
  type CreditPackId,
} from "@/lib/brain/plans";
import { creditBalance, getCreditBalance } from "@/lib/brain/credits";
import { hashApiKey, issueCreditsKey, loadKeyRecord } from "@/lib/brain/keys";
import { getBrainRedis } from "@/lib/brain/redis";
import {
  checkoutConfigured,
  formatUsdc,
  normalizeTxId,
  receivingAddress,
  uniqueExpectedAtomic,
  type CheckoutNetwork,
} from "@/lib/brain/usdc";
import { verifyBaseUsdcTransfer, type BaseRpcFetch } from "@/lib/brain/verify-base";
import { verifySolanaUsdcTransfer, type SolanaRpcFetch } from "@/lib/brain/verify-solana";

const ORDER_TTL_SECONDS = 60 * 60 * 2; // 2 hours
const CLAIM_TTL_SECONDS = 60 * 60 * 24 * 365; // 1 year replay lock
const CREATE_LIMIT_PER_HOUR = 20;
const VERIFY_LIMIT_PER_HOUR = 40;

export type CheckoutKind = "credits" | "audit";

export type CheckoutOrder = {
  id: string;
  kind: CheckoutKind;
  packId?: CreditPackId;
  auditId?: AuditOptionId;
  network: CheckoutNetwork;
  expectedAtomic: string;
  usd: number;
  credits?: number;
  /** SHA-256 of target ap_live_ key when topping up an existing key. Never store raw. */
  targetKeyHash?: string | null;
  orgNote?: string | null;
  status: "pending" | "paid" | "expired";
  createdAt: string;
  expiresAt: string;
  paidAt?: string;
  txId?: string;
  creditedKeyHash?: string;
  label: string;
};

type MemoryCheckout = {
  orders: Map<string, CheckoutOrder>;
  claims: Set<string>;
  audits: Map<string, CheckoutOrder>;
  rate: Map<string, number[]>;
};

const memory: MemoryCheckout = {
  orders: new Map(),
  claims: new Set(),
  audits: new Map(),
  rate: new Map(),
};

export function resetCheckoutMemory() {
  memory.orders.clear();
  memory.claims.clear();
  memory.audits.clear();
  memory.rate.clear();
}

function orderKey(id: string) {
  return `brain:order:${id}`;
}

function claimKey(network: CheckoutNetwork, txId: string) {
  return `brain:txclaim:${network}:${txId}`;
}

function auditKey(id: string) {
  return `brain:audit:${id}`;
}

function newOrderId() {
  return `ord_${randomBytes(12).toString("hex")}`;
}

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

async function rateLimit(bucket: string, ip: string, limit: number, windowMs: number): Promise<boolean> {
  const now = Date.now();
  const key = `${bucket}:${ip}`;
  const client = getBrainRedis();
  if (!client) {
    const fresh = (memory.rate.get(key) ?? []).filter((stamp) => now - stamp < windowMs);
    if (fresh.length >= limit) {
      memory.rate.set(key, fresh);
      return false;
    }
    fresh.push(now);
    memory.rate.set(key, fresh);
    return true;
  }
  // Sliding window via sorted set
  const redisKey = `brain:rl:checkout:${key}`;
  const member = `${now}:${randomBytes(4).toString("hex")}`;
  await client.zadd(redisKey, { score: now, member });
  await client.zremrangebyscore(redisKey, 0, now - windowMs);
  const count = await client.zcard(redisKey);
  await client.expire(redisKey, Math.ceil(windowMs / 1000) + 5);
  return count <= limit;
}

export function publicCheckoutConfig() {
  const configured = checkoutConfigured();
  return {
    creditUnit: { name: "credit", callsPerCredit: 1, description: "1 credit = 1 metered Brain API or MCP call" },
    networks: {
      base: {
        configured: configured.base,
        chainId: 8453,
        caip2: "eip155:8453",
        usdc: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
        decimals: 6,
        address: configured.base ? receivingAddress("base") : null,
      },
      solana: {
        configured: configured.solana,
        mint: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
        decimals: 6,
        address: configured.solana ? receivingAddress("solana") : null,
      },
    },
    packs: Object.values(CREDIT_PACKS).map((pack) => ({
      id: pack.id,
      label: pack.label,
      usd: pack.usd,
      credits: pack.credits,
      note: pack.note,
    })),
    enterprise: ENTERPRISE_CONTACT,
    audits: Object.values(AUDIT_OPTIONS).map((audit) => ({
      id: audit.id,
      label: audit.label,
      usd: audit.usd,
      note: audit.note,
    })),
    fee: "0%",
    notice:
      "USDC on Base or Solana, 0% fee, no middleman. A paid audit never buys a better grade — the grade comes from the static audit.",
  };
}

export type CreateOrderInput = {
  kind: CheckoutKind;
  packId?: string;
  auditId?: string;
  network: CheckoutNetwork;
  /** Optional existing ap_live_ key to top up (raw; hashed before storage). */
  targetApiKey?: string | null;
  orgNote?: string | null;
};

export type CreateOrderResult =
  | { ok: true; order: CheckoutOrder; payTo: string; amountUsdc: string; instructions: string }
  | { ok: false; status: number; code: string; message: string };

export async function createCheckoutOrder(request: Request, input: CreateOrderInput): Promise<CreateOrderResult> {
  const ip = clientIp(request);
  if (!(await rateLimit("create", ip, CREATE_LIMIT_PER_HOUR, 3_600_000))) {
    return { ok: false, status: 429, code: "rate_limited", message: "Too many checkout orders from this IP. Try again later." };
  }

  if (input.network !== "base" && input.network !== "solana") {
    return { ok: false, status: 400, code: "invalid_network", message: "network must be base or solana." };
  }

  const payTo = receivingAddress(input.network);
  if (!payTo) {
    return {
      ok: false,
      status: 503,
      code: "checkout_not_configured",
      message: `USDC checkout on ${input.network} is not configured yet. Set AGENTPEDIA_USDC_${input.network === "base" ? "BASE" : "SOLANA"}_ADDRESS.`,
    };
  }

  let usd = 0;
  let credits: number | undefined;
  let packId: CreditPackId | undefined;
  let auditId: AuditOptionId | undefined;
  let label = "";

  if (input.kind === "credits") {
    if (!input.packId || !isCreditPack(input.packId)) {
      return { ok: false, status: 400, code: "invalid_pack", message: "packId must be starter, builder, or team." };
    }
    const pack = CREDIT_PACKS[input.packId];
    packId = pack.id;
    usd = pack.usd;
    credits = pack.credits;
    label = `${pack.label} pack (${pack.credits.toLocaleString("en-US")} credits)`;
  } else if (input.kind === "audit") {
    if (!input.auditId || !isAuditOption(input.auditId)) {
      return {
        ok: false,
        status: 400,
        code: "invalid_audit",
        message: "auditId must be verified, certified_skill, or certified_agent.",
      };
    }
    const audit = AUDIT_OPTIONS[input.auditId];
    auditId = audit.id;
    usd = audit.usd;
    label = audit.label;
  } else {
    return { ok: false, status: 400, code: "invalid_kind", message: "kind must be credits or audit." };
  }

  let targetKeyHash: string | null = null;
  if (input.targetApiKey) {
    const match = /^(ap_live_[A-Za-z0-9]{32})$/.exec(input.targetApiKey.trim());
    if (!match) {
      return {
        ok: false,
        status: 400,
        code: "invalid_target_key",
        message: "targetApiKey must be ap_live_ followed by 32 letters or digits.",
      };
    }
    targetKeyHash = hashApiKey(match[1]);
    const existing = await loadKeyRecord(targetKeyHash);
    // Also allow keys already in guard memory (tests / live Redis via loadKey in guard path)
    if (!existing) {
      // soft: still allow top-up intent; verify will credit the hash even if key was created later
    }
  }

  const id = newOrderId();
  const expectedAtomic = uniqueExpectedAtomic(usd, id);
  const now = Date.now();
  const order: CheckoutOrder = {
    id,
    kind: input.kind,
    packId,
    auditId,
    network: input.network,
    expectedAtomic: expectedAtomic.toString(),
    usd,
    credits,
    targetKeyHash,
    orgNote: input.orgNote?.trim().slice(0, 200) || null,
    status: "pending",
    createdAt: new Date(now).toISOString(),
    expiresAt: new Date(now + ORDER_TTL_SECONDS * 1000).toISOString(),
    label,
  };

  await saveOrder(order);

  const amountUsdc = formatUsdc(expectedAtomic);
  const asset = input.network === "base" ? "USDC on Base" : "USDC on Solana";
  const instructions =
    input.kind === "audit"
      ? `Send exactly ${amountUsdc} ${asset} to ${payTo}. A paid audit never buys a better grade. After the transfer confirms, submit the transaction ${input.network === "base" ? "hash" : "signature"} to complete this order.`
      : `Send exactly ${amountUsdc} ${asset} to ${payTo}. After the transfer confirms, submit the transaction ${input.network === "base" ? "hash" : "signature"} to credit ${credits?.toLocaleString("en-US")} calls.`;

  return { ok: true, order, payTo, amountUsdc, instructions };
}

async function saveOrder(order: CheckoutOrder) {
  const client = getBrainRedis();
  const ttl = Math.max(60, Math.ceil((Date.parse(order.expiresAt) - Date.now()) / 1000) + 60);
  if (!client) {
    memory.orders.set(order.id, order);
    if (order.kind === "audit" && order.status === "paid") {
      memory.audits.set(order.id, order);
    }
    return;
  }
  await client.set(orderKey(order.id), order, { ex: Math.max(ttl, ORDER_TTL_SECONDS) });
  if (order.kind === "audit" && order.status === "paid") {
    await client.set(auditKey(order.id), order);
  }
}

export async function getCheckoutOrder(id: string): Promise<CheckoutOrder | null> {
  const client = getBrainRedis();
  if (!client) {
    const order = memory.orders.get(id) ?? null;
    if (order && order.status === "pending" && Date.parse(order.expiresAt) < Date.now()) {
      return { ...order, status: "expired" };
    }
    return order;
  }
  const value = await client.get<CheckoutOrder | string>(orderKey(id));
  if (!value) return null;
  const order = typeof value === "string" ? (JSON.parse(value) as CheckoutOrder) : value;
  if (order.status === "pending" && Date.parse(order.expiresAt) < Date.now()) {
    return { ...order, status: "expired" };
  }
  return order;
}

/** Atomically claim a (network, tx) so a payment cannot be redeemed twice. */
export async function claimPayment(network: CheckoutNetwork, txId: string, orderId: string): Promise<boolean> {
  const key = claimKey(network, txId);
  const client = getBrainRedis();
  if (!client) {
    if (memory.claims.has(key)) return false;
    memory.claims.add(key);
    return true;
  }
  const result = await client.set(key, orderId, { nx: true, ex: CLAIM_TTL_SECONDS });
  return result === "OK";
}

export type VerifyOrderInput = {
  orderId: string;
  txId: string;
};

export type VerifyOrderResult =
  | {
      ok: true;
      order: CheckoutOrder;
      creditBalance?: number;
      /** Raw ap_live_ key returned once when a new key is minted. Never logged. */
      apiKey?: string;
      message: string;
    }
  | { ok: false; status: number; code: string; message: string };

export async function verifyCheckoutOrder(
  request: Request,
  input: VerifyOrderInput,
  options: { baseRpc?: BaseRpcFetch; solanaRpc?: SolanaRpcFetch } = {},
): Promise<VerifyOrderResult> {
  const ip = clientIp(request);
  if (!(await rateLimit("verify", ip, VERIFY_LIMIT_PER_HOUR, 3_600_000))) {
    return { ok: false, status: 429, code: "rate_limited", message: "Too many verification attempts from this IP." };
  }

  const order = await getCheckoutOrder(input.orderId);
  if (!order) {
    return { ok: false, status: 404, code: "order_not_found", message: "Unknown checkout order." };
  }
  if (order.status === "paid") {
    return { ok: false, status: 409, code: "already_paid", message: "This order was already paid and credited." };
  }
  if (order.status === "expired" || Date.parse(order.expiresAt) < Date.now()) {
    return { ok: false, status: 410, code: "order_expired", message: "This checkout order has expired. Create a new one." };
  }

  let txId: string;
  try {
    txId = normalizeTxId(order.network, input.txId);
  } catch (error) {
    return {
      ok: false,
      status: 400,
      code: "invalid_tx",
      message: error instanceof Error ? error.message : "Invalid transaction id.",
    };
  }

  const payTo = receivingAddress(order.network);
  if (!payTo) {
    return {
      ok: false,
      status: 503,
      code: "checkout_not_configured",
      message: "Checkout receiving address is not configured.",
    };
  }

  const expectedAtomic = BigInt(order.expectedAtomic);

  if (order.network === "base") {
    const result = await verifyBaseUsdcTransfer({
      txHash: txId,
      expectedTo: payTo,
      expectedAtomic,
      rpc: options.baseRpc,
    });
    if (!result.ok) {
      return { ok: false, status: 400, code: result.code, message: result.message };
    }
  } else {
    const result = await verifySolanaUsdcTransfer({
      signature: txId,
      expectedOwner: payTo,
      expectedAtomic,
      rpc: options.solanaRpc,
    });
    if (!result.ok) {
      return { ok: false, status: 400, code: result.code, message: result.message };
    }
  }

  const claimed = await claimPayment(order.network, txId, order.id);
  if (!claimed) {
    return {
      ok: false,
      status: 409,
      code: "replay",
      message: "This transaction was already redeemed for another order.",
    };
  }

  const paid: CheckoutOrder = {
    ...order,
    status: "paid",
    paidAt: new Date().toISOString(),
    txId,
  };

  if (order.kind === "audit") {
    await saveOrder(paid);
    return {
      ok: true,
      order: paid,
      message:
        "Payment verified. Audit request recorded for fulfillment. A paid audit never buys a better grade — the grade comes from the static audit.",
    };
  }

  const credits = order.credits ?? 0;
  let apiKey: string | undefined;
  let keyHash = order.targetKeyHash ?? null;

  if (keyHash) {
    const existing = await loadKeyRecord(keyHash);
    if (!existing) {
      // Target hash was provided but unknown — still credit the hash; mint is not needed.
    }
  } else {
    const org =
      order.orgNote?.replace(/[^a-zA-Z0-9_-]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) ||
      `prepaid-${createHash("sha256").update(order.id).digest("hex").slice(0, 8)}`;
    const issued = await issueCreditsKey({ org });
    apiKey = issued.rawKey;
    keyHash = issued.keyHash;
  }

  const balance = await creditBalance(keyHash!, credits);
  paid.creditedKeyHash = keyHash!;
  await saveOrder(paid);

  return {
    ok: true,
    order: paid,
    creditBalance: balance,
    apiKey,
    message: apiKey
      ? `Payment verified. ${credits.toLocaleString("en-US")} credits added. Save your API key — it is shown once.`
      : `Payment verified. ${credits.toLocaleString("en-US")} credits added. Balance: ${balance.toLocaleString("en-US")}.`,
  };
}

export async function usageCreditsForKey(keyHash: string | null | undefined) {
  if (!keyHash) return null;
  return getCreditBalance(keyHash);
}

export { clientIp as checkoutClientIp };
