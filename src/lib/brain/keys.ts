import { randomBytes } from "node:crypto";
import { hashApiKey, loadKeyRecord, putKeyRecord, type KeyRecord } from "@/lib/brain/guard";
import type { PlanId } from "@/lib/brain/plans";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

/** Mint ap_live_ + 32 alphanumeric chars. Caller must store only the hash. */
export function mintRawApiKey(): string {
  const bytes = randomBytes(32);
  let suffix = "";
  for (let i = 0; i < 32; i += 1) {
    suffix += ALPHABET[bytes[i]! % ALPHABET.length];
  }
  return `ap_live_${suffix}`;
}

export async function issueCreditsKey(options: {
  org: string;
  plan?: PlanId;
  scopes?: string[];
}): Promise<{ rawKey: string; keyHash: string; record: KeyRecord }> {
  const rawKey = mintRawApiKey();
  const keyHash = hashApiKey(rawKey);
  const record: KeyRecord = {
    org: options.org,
    plan: options.plan ?? "credits",
    created: new Date().toISOString(),
    last_used: null,
    scopes: options.scopes ?? ["read"],
  };
  await putKeyRecord(keyHash, record);
  return { rawKey, keyHash, record };
}

export { hashApiKey, loadKeyRecord };
