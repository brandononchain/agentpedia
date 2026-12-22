import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import {
  claimPayment,
  createCheckoutOrder,
  publicCheckoutConfig,
  resetCheckoutMemory,
  verifyCheckoutOrder,
} from "./checkout";
import { getCreditBalance, resetCreditsMemory } from "./credits";
import { hashApiKey, rememberKeyForTests, resetBrainGuard } from "./guard";
import { USDC_BASE, USDC_SOLANA } from "./usdc";
import type { BaseRpcFetch } from "./verify-base";
import type { SolanaRpcFetch } from "./verify-solana";

const BASE_ADDR = "0x1111111111111111111111111111111111111111";
const SOL_ADDR = "AgentpediaSo1anaReceivingAddress111111111";

function clearEnv() {
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  delete process.env.AGENTPEDIA_USDC_BASE_ADDRESS;
  delete process.env.AGENTPEDIA_USDC_SOLANA_ADDRESS;
}

function request(ip = "198.51.100.7") {
  return new Request("https://agentpedia.sh/api/v1/checkout/orders", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": ip },
  });
}

function padAddress(address: string) {
  return `0x${"0".repeat(24)}${address.slice(2).toLowerCase()}`;
}

function baseRpcFor(amount: bigint, to = BASE_ADDR): BaseRpcFetch {
  return async (method) => {
    if (method === "eth_blockNumber") return "0x64";
    if (method === "eth_getTransactionReceipt") {
      return {
        status: "0x1",
        blockNumber: "0x63",
        logs: [
          {
            address: USDC_BASE.contract,
            topics: [
              USDC_BASE.transferTopic,
              padAddress("0x2222222222222222222222222222222222222222"),
              padAddress(to),
            ],
            data: `0x${amount.toString(16).padStart(64, "0")}`,
          },
        ],
      };
    }
    throw new Error(method);
  };
}

function solanaRpcFor(amount: bigint, owner = SOL_ADDR): SolanaRpcFetch {
  return async (method) => {
    if (method === "getTransaction") {
      return {
        meta: {
          err: null,
          preTokenBalances: [
            {
              accountIndex: 0,
              mint: USDC_SOLANA.mint,
              owner,
              uiTokenAmount: { amount: "0", decimals: 6 },
            },
          ],
          postTokenBalances: [
            {
              accountIndex: 0,
              mint: USDC_SOLANA.mint,
              owner,
              uiTokenAmount: { amount: amount.toString(), decimals: 6 },
            },
          ],
        },
      };
    }
    throw new Error(method);
  };
}

test("checkout config degrades when wallet env vars are unset", () => {
  clearEnv();
  const config = publicCheckoutConfig();
  assert.equal(config.networks.base.configured, false);
  assert.equal(config.networks.solana.configured, false);
  assert.equal(config.networks.base.address, null);
  assert.equal(config.packs.length, 3);
});

test("create order fails clearly when addresses are unset", async () => {
  resetBrainGuard();
  resetCheckoutMemory();
  clearEnv();
  const result = await createCheckoutOrder(request(), {
    kind: "credits",
    packId: "starter",
    network: "base",
  });
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.equal(result.status, 503);
    assert.equal(result.code, "checkout_not_configured");
  }
});

test("verifying a Base payment mints a new ap_live_ key once and stores only the hash", async () => {
  resetBrainGuard();
  resetCheckoutMemory();
  resetCreditsMemory();
  clearEnv();
  process.env.AGENTPEDIA_USDC_BASE_ADDRESS = BASE_ADDR;

  const created = await createCheckoutOrder(request("203.0.113.1"), {
    kind: "credits",
    packId: "starter",
    network: "base",
    orgNote: "acme-lab",
  });
  assert.equal(created.ok, true);
  if (!created.ok) return;

  const expected = BigInt(created.order.expectedAtomic);
  const txId = `0x${"11".repeat(32)}`;
  const verified = await verifyCheckoutOrder(
    request("203.0.113.1"),
    { orderId: created.order.id, txId },
    { baseRpc: baseRpcFor(expected) },
  );
  assert.equal(verified.ok, true);
  if (!verified.ok) return;
  assert.ok(verified.apiKey);
  assert.match(verified.apiKey!, /^ap_live_[A-Za-z0-9]{32}$/);
  assert.equal(verified.creditBalance, 2500);

  const keyHash = hashApiKey(verified.apiKey!);
  assert.equal(verified.order.creditedKeyHash, keyHash);
  assert.equal(await getCreditBalance(keyHash), 2500);

  // Raw key must not appear in the persisted order record fields we keep.
  assert.equal(JSON.stringify(verified.order).includes(verified.apiKey!), false);
});

test("existing key top-up credits the hashed target without minting", async () => {
  resetBrainGuard();
  resetCheckoutMemory();
  resetCreditsMemory();
  clearEnv();
  process.env.AGENTPEDIA_USDC_BASE_ADDRESS = BASE_ADDR;

  const raw = `ap_live_${"f".repeat(32)}`;
  rememberKeyForTests(raw, {
    org: "existing",
    plan: "builder",
    created: "2026-12-01T00:00:00Z",
    last_used: null,
    scopes: ["read"],
  });

  const created = await createCheckoutOrder(request("203.0.113.2"), {
    kind: "credits",
    packId: "starter",
    network: "base",
    targetApiKey: raw,
  });
  assert.equal(created.ok, true);
  if (!created.ok) return;
  assert.equal(created.order.targetKeyHash, hashApiKey(raw));

  const verified = await verifyCheckoutOrder(
    request("203.0.113.2"),
    { orderId: created.order.id, txId: `0x${"22".repeat(32)}` },
    { baseRpc: baseRpcFor(BigInt(created.order.expectedAtomic)) },
  );
  assert.equal(verified.ok, true);
  if (!verified.ok) return;
  assert.equal(verified.apiKey, undefined);
  assert.equal(verified.creditBalance, 2500);
  assert.equal(await getCreditBalance(hashApiKey(raw)), 2500);
});

test("replay attack is rejected by atomic claim", async () => {
  resetBrainGuard();
  resetCheckoutMemory();
  resetCreditsMemory();
  clearEnv();
  process.env.AGENTPEDIA_USDC_BASE_ADDRESS = BASE_ADDR;

  const first = await createCheckoutOrder(request("203.0.113.3"), {
    kind: "credits",
    packId: "starter",
    network: "base",
  });
  const second = await createCheckoutOrder(request("203.0.113.4"), {
    kind: "credits",
    packId: "starter",
    network: "base",
  });
  assert.ok(first.ok && second.ok);
  if (!first.ok || !second.ok) return;

  const txId = `0x${"33".repeat(32)}`;
  // Use max expected so both verifiers would accept the chain evidence.
  const amount =
    BigInt(first.order.expectedAtomic) > BigInt(second.order.expectedAtomic)
      ? BigInt(first.order.expectedAtomic)
      : BigInt(second.order.expectedAtomic);

  const a = await verifyCheckoutOrder(request("203.0.113.3"), { orderId: first.order.id, txId }, { baseRpc: baseRpcFor(amount) });
  const b = await verifyCheckoutOrder(request("203.0.113.4"), { orderId: second.order.id, txId }, { baseRpc: baseRpcFor(amount) });
  assert.equal(a.ok, true);
  assert.equal(b.ok, false);
  if (!b.ok) {
    assert.equal(b.status, 409);
    assert.equal(b.code, "replay");
  }

  const claimedAgain = await claimPayment("base", txId, "ord_other");
  assert.equal(claimedAgain, false);
});

test("Solana verification path credits the ledger", async () => {
  resetBrainGuard();
  resetCheckoutMemory();
  resetCreditsMemory();
  clearEnv();
  process.env.AGENTPEDIA_USDC_SOLANA_ADDRESS = SOL_ADDR;

  const created = await createCheckoutOrder(request("203.0.113.5"), {
    kind: "credits",
    packId: "builder",
    network: "solana",
  });
  assert.equal(created.ok, true);
  if (!created.ok) return;

  const sig = "5".repeat(88);
  const verified = await verifyCheckoutOrder(
    request("203.0.113.5"),
    { orderId: created.order.id, txId: sig },
    { solanaRpc: solanaRpcFor(BigInt(created.order.expectedAtomic)) },
  );
  assert.equal(verified.ok, true);
  if (!verified.ok) return;
  assert.equal(verified.creditBalance, 25_000);
  assert.ok(verified.apiKey);
});

test("paid audit records an intent and never returns an API key", async () => {
  resetBrainGuard();
  resetCheckoutMemory();
  clearEnv();
  process.env.AGENTPEDIA_USDC_BASE_ADDRESS = BASE_ADDR;

  const created = await createCheckoutOrder(request("203.0.113.6"), {
    kind: "audit",
    auditId: "verified",
    network: "base",
    orgNote: "audit-me",
  });
  assert.equal(created.ok, true);
  if (!created.ok) return;
  assert.match(created.instructions, /never buys a better grade/i);

  const verified = await verifyCheckoutOrder(
    request("203.0.113.6"),
    { orderId: created.order.id, txId: `0x${"44".repeat(32)}` },
    { baseRpc: baseRpcFor(BigInt(created.order.expectedAtomic)) },
  );
  assert.equal(verified.ok, true);
  if (!verified.ok) return;
  assert.equal(verified.apiKey, undefined);
  assert.equal(verified.creditBalance, undefined);
  assert.match(verified.message, /never buys a better grade/i);
});

test("order expected atomic amount is unique per order id", async () => {
  resetBrainGuard();
  resetCheckoutMemory();
  clearEnv();
  process.env.AGENTPEDIA_USDC_BASE_ADDRESS = BASE_ADDR;
  const a = await createCheckoutOrder(request("203.0.113.8"), { kind: "credits", packId: "starter", network: "base" });
  const b = await createCheckoutOrder(request("203.0.113.9"), { kind: "credits", packId: "starter", network: "base" });
  assert.ok(a.ok && b.ok);
  if (!a.ok || !b.ok) return;
  assert.notEqual(a.order.expectedAtomic, b.order.expectedAtomic);
  assert.notEqual(a.order.id, b.order.id);
  // Both near $10.00 with a micro suffix.
  assert.ok(BigInt(a.order.expectedAtomic) >= BigInt(10000001));
  assert.ok(BigInt(a.order.expectedAtomic) <= BigInt(10009999));
});

test("hash scheme matches sha256 of the full raw key", () => {
  const raw = `ap_live_${"g".repeat(32)}`;
  assert.equal(hashApiKey(raw), createHash("sha256").update(raw).digest("hex"));
});
