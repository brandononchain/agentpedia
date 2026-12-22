import assert from "node:assert/strict";
import test from "node:test";
import { USDC_BASE } from "./usdc";
import { verifyBaseUsdcTransfer, type BaseRpcFetch } from "./verify-base";

const PAY_TO = "0x1111111111111111111111111111111111111111";
const OTHER = "0x2222222222222222222222222222222222222222";
const TX = `0x${"ab".repeat(32)}`;
const EXPECTED = BigInt(10000001);

function padAddress(address: string) {
  return `0x${"0".repeat(24)}${address.slice(2).toLowerCase()}`;
}

function transferLog(opts: { token: string; from: string; to: string; amount: bigint }) {
  return {
    address: opts.token,
    topics: [USDC_BASE.transferTopic, padAddress(opts.from), padAddress(opts.to)],
    data: `0x${opts.amount.toString(16).padStart(64, "0")}`,
  };
}

function mockRpc(receipt: unknown, latest = "0x64"): BaseRpcFetch {
  return async (method) => {
    if (method === "eth_getTransactionReceipt") return receipt;
    if (method === "eth_blockNumber") return latest;
    throw new Error(`unexpected ${method}`);
  };
}

test("Base USDC transfer verifies a valid receipt", async () => {
  const receipt = {
    status: "0x1",
    blockNumber: "0x63",
    logs: [
      transferLog({
        token: USDC_BASE.contract,
        from: OTHER,
        to: PAY_TO,
        amount: EXPECTED,
      }),
    ],
  };
  const result = await verifyBaseUsdcTransfer({
    txHash: TX,
    expectedTo: PAY_TO,
    expectedAtomic: EXPECTED,
    rpc: mockRpc(receipt),
  });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.atomicReceived, EXPECTED);
    assert.equal(result.confirmations, 2);
  }
});

test("Base rejects wrong token contract", async () => {
  const receipt = {
    status: "0x1",
    blockNumber: "0x63",
    logs: [transferLog({ token: OTHER, from: OTHER, to: PAY_TO, amount: EXPECTED })],
  };
  const result = await verifyBaseUsdcTransfer({
    txHash: TX,
    expectedTo: PAY_TO,
    expectedAtomic: EXPECTED,
    rpc: mockRpc(receipt),
  });
  assert.equal(result.ok, false);
  if (!result.ok) assert.equal(result.code, "wrong_token");
});

test("Base rejects wrong recipient", async () => {
  const receipt = {
    status: "0x1",
    blockNumber: "0x63",
    logs: [
      transferLog({
        token: USDC_BASE.contract,
        from: OTHER,
        to: OTHER,
        amount: EXPECTED,
      }),
    ],
  };
  const result = await verifyBaseUsdcTransfer({
    txHash: TX,
    expectedTo: PAY_TO,
    expectedAtomic: EXPECTED,
    rpc: mockRpc(receipt),
  });
  assert.equal(result.ok, false);
  if (!result.ok) assert.equal(result.code, "wrong_recipient");
});

test("Base rejects underpayment", async () => {
  const receipt = {
    status: "0x1",
    blockNumber: "0x63",
    logs: [
      transferLog({
        token: USDC_BASE.contract,
        from: OTHER,
        to: PAY_TO,
        amount: EXPECTED - BigInt(1),
      }),
    ],
  };
  const result = await verifyBaseUsdcTransfer({
    txHash: TX,
    expectedTo: PAY_TO,
    expectedAtomic: EXPECTED,
    rpc: mockRpc(receipt),
  });
  assert.equal(result.ok, false);
  if (!result.ok) assert.equal(result.code, "underpayment");
});

test("Base rejects failed transactions", async () => {
  const receipt = {
    status: "0x0",
    blockNumber: "0x63",
    logs: [
      transferLog({
        token: USDC_BASE.contract,
        from: OTHER,
        to: PAY_TO,
        amount: EXPECTED,
      }),
    ],
  };
  const result = await verifyBaseUsdcTransfer({
    txHash: TX,
    expectedTo: PAY_TO,
    expectedAtomic: EXPECTED,
    rpc: mockRpc(receipt),
  });
  assert.equal(result.ok, false);
  if (!result.ok) assert.equal(result.code, "tx_failed");
});
