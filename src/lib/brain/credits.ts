import { getBrainRedis } from "@/lib/brain/redis";

/**
 * Prepaid credit ledger.
 * Balance key: brain:credits:${keyHash} → integer string.
 * 1 credit = 1 metered Brain API/MCP call.
 */

const memoryBalances = new Map<string, number>();

export function resetCreditsMemory() {
  memoryBalances.clear();
}

export function creditsKey(keyHash: string) {
  return `brain:credits:${keyHash}`;
}

export async function getCreditBalance(keyHash: string): Promise<number> {
  const client = getBrainRedis();
  if (!client) return memoryBalances.get(keyHash) ?? 0;
  const raw = await client.get<number | string>(creditsKey(keyHash));
  if (raw == null) return 0;
  const value = typeof raw === "number" ? raw : Number(raw);
  return Number.isFinite(value) ? Math.max(0, Math.trunc(value)) : 0;
}

/** Atomically add credits. Returns the new balance. */
export async function creditBalance(keyHash: string, amount: number): Promise<number> {
  if (!Number.isInteger(amount) || amount <= 0) {
    throw new Error("credit amount must be a positive integer");
  }
  const client = getBrainRedis();
  if (!client) {
    const next = (memoryBalances.get(keyHash) ?? 0) + amount;
    memoryBalances.set(keyHash, next);
    return next;
  }
  const next = await client.incrby(creditsKey(keyHash), amount);
  return Number(next);
}

export type DeductResult =
  | { ok: true; balance: number; deducted: number }
  | { ok: false; balance: number; deducted: 0; code: "insufficient_credits" };

/**
 * Atomically deduct credits. Concurrent callers cannot overspend:
 * Redis uses a Lua compare-and-decr; memory uses a sync check-then-set.
 */
export async function deductCredits(keyHash: string, amount = 1): Promise<DeductResult> {
  if (!Number.isInteger(amount) || amount <= 0) {
    throw new Error("deduct amount must be a positive integer");
  }
  const client = getBrainRedis();
  if (!client) {
    const balance = memoryBalances.get(keyHash) ?? 0;
    if (balance < amount) {
      return { ok: false, balance, deducted: 0, code: "insufficient_credits" };
    }
    const next = balance - amount;
    memoryBalances.set(keyHash, next);
    return { ok: true, balance: next, deducted: amount };
  }

  // KEYS[1]=balance key, ARGV[1]=amount
  const script = `
local bal = tonumber(redis.call('GET', KEYS[1]) or '0')
local need = tonumber(ARGV[1])
if bal < need then
  return {0, bal}
end
local next = redis.call('DECRBY', KEYS[1], need)
return {1, next}
`;
  const result = (await client.eval(script, [creditsKey(keyHash)], [String(amount)])) as [number, number] | number[];
  const ok = Number(result[0]) === 1;
  const balance = Math.max(0, Math.trunc(Number(result[1])));
  if (!ok) {
    return { ok: false, balance, deducted: 0, code: "insufficient_credits" };
  }
  return { ok: true, balance, deducted: amount };
}

/** Force-set balance (tests only). */
export function setCreditBalanceForTests(keyHash: string, amount: number) {
  memoryBalances.set(keyHash, amount);
}
