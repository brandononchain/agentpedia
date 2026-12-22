/**
 * Brain pricing and prepaid credit packs — single source of truth.
 *
 * Credit unit: 1 credit = 1 metered Brain API or MCP call.
 * Integer credits keep future x402 per-call pricing simple (charge N credits
 * per operation without fractional units). Packs buy credits in USDC at 0% fee.
 * Monthly plan quotas (free / builder / team / enterprise) stay unchanged;
 * prepaid credits top up a key or mint a new `credits` key, and also cover
 * calls after a monthly quota is exhausted.
 */

export const PLAN_IDS = ["free", "builder", "team", "enterprise", "credits"] as const;
export type PlanId = (typeof PLAN_IDS)[number];

export const ANON_DAILY_LIMIT = 100;

/** Calendar-month hard stops. Enterprise uses the key's monthlyLimit, else this default. Credits plan has no monthly quota. */
export const PLAN_MONTHLY: Record<PlanId, number> = {
  free: 1_000,
  builder: 25_000,
  team: 150_000,
  enterprise: 1_000_000,
  credits: 0,
};

export const PLAN_COPY = {
  free: { price: "$0", calls: "1,000 calls/mo", note: "Hard stop. Skill text stays free." },
  builder: {
    price: "$19/mo",
    calls: "25,000 calls/mo included",
    note: "Prepaid packs available below",
  },
  team: {
    price: "$99/mo",
    calls: "150,000 calls, 5 seats, org-wide trust rules, 50 private skills",
    note: "Prepaid packs available below",
  },
  enterprise: {
    price: "from $1,500/mo",
    calls: "Custom volume, SSO, and an SLA",
    note: "Contact for custom volume",
  },
  credits: {
    price: "prepaid",
    calls: "Pay-as-you-go credits (1 credit = 1 call)",
    note: "Top up with USDC on Base or Solana",
  },
} as const;

/** Prepaid credit packs priced in whole USD (USDC 1:1). */
export const CREDIT_PACK_IDS = ["starter", "builder", "team"] as const;
export type CreditPackId = (typeof CREDIT_PACK_IDS)[number];

export type CreditPack = {
  id: CreditPackId;
  label: string;
  usd: number;
  credits: number;
  note: string;
};

export const CREDIT_PACKS: Record<CreditPackId, CreditPack> = {
  starter: {
    id: "starter",
    label: "Starter",
    usd: 10,
    credits: 2_500,
    note: "$10 for 2,500 calls",
  },
  builder: {
    id: "builder",
    label: "Builder",
    usd: 19,
    credits: 25_000,
    note: "$19 for 25,000 calls",
  },
  team: {
    id: "team",
    label: "Team",
    usd: 99,
    credits: 150_000,
    note: "$99 for 150,000 calls",
  },
};

export const ENTERPRISE_CONTACT = {
  label: "Enterprise",
  price: "from $1,500/mo",
  note: "Custom volume — contact for a quote",
} as const;

/** Paid audit intents. A paid audit never buys a better grade. */
export const AUDIT_OPTION_IDS = ["verified", "certified_skill", "certified_agent"] as const;
export type AuditOptionId = (typeof AUDIT_OPTION_IDS)[number];

export type AuditOption = {
  id: AuditOptionId;
  label: string;
  usd: number;
  note: string;
};

export const AUDIT_OPTIONS: Record<AuditOptionId, AuditOption> = {
  verified: {
    id: "verified",
    label: "Verified audit",
    usd: 149,
    note: "Per entry. Does not buy a better grade.",
  },
  certified_skill: {
    id: "certified_skill",
    label: "Certified skill",
    usd: 1_500,
    note: "Does not buy a better grade. The grade comes from the static audit.",
  },
  certified_agent: {
    id: "certified_agent",
    label: "Certified agent",
    usd: 3_500,
    note: "Does not buy a better grade. The grade comes from the static audit.",
  },
};

export const AUDIT_MONITORING_USD = 29;

export const CREDIT_UNIT = {
  name: "credit",
  callsPerCredit: 1,
  description: "1 credit = 1 metered Brain API or MCP call",
} as const;

export function isPlan(value: string): value is PlanId {
  return (PLAN_IDS as readonly string[]).includes(value);
}

export function isCreditPack(value: string): value is CreditPackId {
  return (CREDIT_PACK_IDS as readonly string[]).includes(value);
}

export function isAuditOption(value: string): value is AuditOptionId {
  return (AUDIT_OPTION_IDS as readonly string[]).includes(value);
}

export function monthlyLimit(plan: PlanId, override?: number | null) {
  if (plan === "credits") return 0;
  if (plan === "enterprise" && override && override > 0) return override;
  return PLAN_MONTHLY[plan];
}

export function yyyymm(now = new Date()) {
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  return `${year}${month}`;
}

/** Whole USD → USDC atomic units (6 decimals). */
export function usdToUsdcAtomic(usd: number): bigint {
  if (!Number.isFinite(usd) || usd < 0) throw new Error("usd must be a non-negative number");
  return BigInt(Math.round(usd * 1_000_000));
}
