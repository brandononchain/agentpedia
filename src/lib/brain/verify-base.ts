import { normalizeEvmAddress, rpcUrl, USDC_BASE } from "@/lib/brain/usdc";

export type BaseVerifyOk = {
  ok: true;
  atomicReceived: bigint;
  blockNumber: number;
  confirmations: number;
  from: string | null;
};

export type BaseVerifyFail = {
  ok: false;
  code:
    | "tx_not_found"
    | "tx_failed"
    | "insufficient_confirmations"
    | "wrong_token"
    | "wrong_recipient"
    | "underpayment"
    | "rpc_error";
  message: string;
};

export type BaseVerifyResult = BaseVerifyOk | BaseVerifyFail;

type JsonRpcResponse = {
  result?: unknown;
  error?: { message?: string };
};

export type BaseRpcFetch = (method: string, params: unknown[]) => Promise<unknown>;

function topicAddress(topic: string): string {
  // topics[1]/[2] are 32-byte left-padded addresses
  return normalizeEvmAddress(`0x${topic.slice(-40)}`);
}

function decodeUint256(data: string): bigint {
  const hex = data.startsWith("0x") ? data.slice(2) : data;
  return BigInt(`0x${hex || "0"}`);
}

export function createBaseRpcFetch(fetchImpl: typeof fetch = fetch): BaseRpcFetch {
  const url = rpcUrl("base");
  return async (method, params) => {
    const response = await fetchImpl(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    });
    if (!response.ok) {
      throw new Error(`Base RPC HTTP ${response.status}`);
    }
    const body = (await response.json()) as JsonRpcResponse;
    if (body.error) {
      throw new Error(body.error.message || "Base RPC error");
    }
    return body.result;
  };
}

/**
 * Verify a Base USDC Transfer to our configured address for >= expectedAtomic.
 * Never trusts client-supplied amounts, recipients, or statuses.
 */
export async function verifyBaseUsdcTransfer(options: {
  txHash: string;
  expectedTo: string;
  expectedAtomic: bigint;
  rpc?: BaseRpcFetch;
  minConfirmations?: number;
}): Promise<BaseVerifyResult> {
  const rpc = options.rpc ?? createBaseRpcFetch();
  const minConfirmations = options.minConfirmations ?? USDC_BASE.minConfirmations;
  const expectedTo = normalizeEvmAddress(options.expectedTo);
  const usdc = normalizeEvmAddress(USDC_BASE.contract);

  let receipt: {
    status?: string;
    blockNumber?: string;
    logs?: Array<{ address?: string; topics?: string[]; data?: string }>;
  } | null;
  let latestHex: string;

  try {
    receipt = (await rpc("eth_getTransactionReceipt", [options.txHash])) as typeof receipt;
    latestHex = (await rpc("eth_blockNumber", [])) as string;
  } catch (error) {
    return {
      ok: false,
      code: "rpc_error",
      message: error instanceof Error ? error.message : "Base RPC failed",
    };
  }

  if (!receipt) {
    return { ok: false, code: "tx_not_found", message: "Transaction receipt not found on Base." };
  }
  if (receipt.status !== "0x1") {
    return { ok: false, code: "tx_failed", message: "Transaction failed on Base (status !== 0x1)." };
  }

  const blockNumber = Number.parseInt(receipt.blockNumber ?? "0x0", 16);
  const latest = Number.parseInt(latestHex ?? "0x0", 16);
  const confirmations = Math.max(0, latest - blockNumber + 1);
  if (confirmations < minConfirmations) {
    return {
      ok: false,
      code: "insufficient_confirmations",
      message: `Need ${minConfirmations} confirmation(s); have ${confirmations}.`,
    };
  }

  let atomicReceived = BigInt(0);
  let from: string | null = null;
  let sawUsdc = false;
  let sawRecipient = false;

  for (const log of receipt.logs ?? []) {
    const address = normalizeEvmAddress(log.address ?? "");
    const topics = log.topics ?? [];
    if (topics[0]?.toLowerCase() !== USDC_BASE.transferTopic) continue;
    if (address !== usdc) continue;
    sawUsdc = true;
    if (topics.length < 3) continue;
    const to = topicAddress(topics[2]);
    if (to !== expectedTo) continue;
    sawRecipient = true;
    from = topicAddress(topics[1]);
    atomicReceived += decodeUint256(log.data ?? "0x0");
  }

  if (!sawUsdc) {
    return {
      ok: false,
      code: "wrong_token",
      message: `No ERC-20 Transfer from the Base USDC contract ${USDC_BASE.contract}.`,
    };
  }
  if (!sawRecipient) {
    return {
      ok: false,
      code: "wrong_recipient",
      message: `No USDC Transfer to the configured Agentpedia address.`,
    };
  }
  if (atomicReceived < options.expectedAtomic) {
    return {
      ok: false,
      code: "underpayment",
      message: `Received ${atomicReceived} atomic USDC; need at least ${options.expectedAtomic}.`,
    };
  }

  return { ok: true, atomicReceived, blockNumber, confirmations, from };
}
