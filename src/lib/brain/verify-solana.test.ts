import assert from "node:assert/strict";
import test from "node:test";
import { USDC_SOLANA } from "./usdc";
import { verifySolanaUsdcTransfer, type SolanaRpcFetch } from "./verify-solana";

const OWNER = "AgentpediaSo1anaReceivingAddress111111111";
const OTHER = "OtherSo1anaOwnerAddress22222222222222222";
const SIG = "5".repeat(88);
const EXPECTED = BigInt(10000001);

function mockRpc(tx: unknown): SolanaRpcFetch {
  return async (method) => {
    if (method === "getTransaction") return tx;
    throw new Error(`unexpected ${method}`);
  };
}

function balances(rows: Array<{ mint: string; owner: string; amount: bigint }>) {
  return rows.map((row, accountIndex) => ({
    accountIndex,
    mint: row.mint,
    owner: row.owner,
    uiTokenAmount: { amount: row.amount.toString(), decimals: 6 },
  }));
}

test("Solana USDC transfer verifies a positive balance delta", async () => {
  const tx = {
    slot: 10,
    meta: {
      err: null,
      preTokenBalances: balances([{ mint: USDC_SOLANA.mint, owner: OWNER, amount: BigInt(100) }]),
      postTokenBalances: balances([{ mint: USDC_SOLANA.mint, owner: OWNER, amount: BigInt(100) + EXPECTED }]),
    },
  };
  const result = await verifySolanaUsdcTransfer({
    signature: SIG,
    expectedOwner: OWNER,
    expectedAtomic: EXPECTED,
    rpc: mockRpc(tx),
  });
  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.atomicReceived, EXPECTED);
});

test("Solana rejects wrong mint", async () => {
  const otherMint = "So11111111111111111111111111111111111111112";
  const tx = {
    meta: {
      err: null,
      preTokenBalances: balances([{ mint: otherMint, owner: OWNER, amount: BigInt(0) }]),
      postTokenBalances: balances([{ mint: otherMint, owner: OWNER, amount: EXPECTED }]),
    },
  };
  const result = await verifySolanaUsdcTransfer({
    signature: SIG,
    expectedOwner: OWNER,
    expectedAtomic: EXPECTED,
    rpc: mockRpc(tx),
  });
  assert.equal(result.ok, false);
  if (!result.ok) assert.equal(result.code, "wrong_mint");
});

test("Solana rejects wrong owner", async () => {
  const tx = {
    meta: {
      err: null,
      preTokenBalances: balances([{ mint: USDC_SOLANA.mint, owner: OTHER, amount: BigInt(0) }]),
      postTokenBalances: balances([{ mint: USDC_SOLANA.mint, owner: OTHER, amount: EXPECTED }]),
    },
  };
  const result = await verifySolanaUsdcTransfer({
    signature: SIG,
    expectedOwner: OWNER,
    expectedAtomic: EXPECTED,
    rpc: mockRpc(tx),
  });
  assert.equal(result.ok, false);
  if (!result.ok) assert.equal(result.code, "wrong_owner");
});

test("Solana rejects underpayment", async () => {
  const tx = {
    meta: {
      err: null,
      preTokenBalances: balances([{ mint: USDC_SOLANA.mint, owner: OWNER, amount: BigInt(0) }]),
      postTokenBalances: balances([{ mint: USDC_SOLANA.mint, owner: OWNER, amount: EXPECTED - BigInt(1) }]),
    },
  };
  const result = await verifySolanaUsdcTransfer({
    signature: SIG,
    expectedOwner: OWNER,
    expectedAtomic: EXPECTED,
    rpc: mockRpc(tx),
  });
  assert.equal(result.ok, false);
  if (!result.ok) assert.equal(result.code, "underpayment");
});

test("Solana rejects failed transactions", async () => {
  const tx = {
    meta: {
      err: { InstructionError: [0, "Custom"] },
      preTokenBalances: [],
      postTokenBalances: [],
    },
  };
  const result = await verifySolanaUsdcTransfer({
    signature: SIG,
    expectedOwner: OWNER,
    expectedAtomic: EXPECTED,
    rpc: mockRpc(tx),
  });
  assert.equal(result.ok, false);
  if (!result.ok) assert.equal(result.code, "tx_failed");
});
