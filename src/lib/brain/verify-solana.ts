import { rpcUrl, USDC_SOLANA } from "@/lib/brain/usdc";

export type SolanaVerifyOk = {
  ok: true;
  atomicReceived: bigint;
  slot: number | null;
};

export type SolanaVerifyFail = {
  ok: false;
  code: "tx_not_found" | "tx_failed" | "wrong_mint" | "wrong_owner" | "underpayment" | "rpc_error";
  message: string;
};

export type SolanaVerifyResult = SolanaVerifyOk | SolanaVerifyFail;

type TokenBalance = {
  accountIndex: number;
  mint: string;
  owner?: string;
  uiTokenAmount?: { amount?: string; decimals?: number };
};

type SolanaTx = {
  slot?: number;
  meta?: {
    err?: unknown;
    preTokenBalances?: TokenBalance[];
    postTokenBalances?: TokenBalance[];
  } | null;
};

type JsonRpcResponse = {
  result?: unknown;
  error?: { message?: string };
};

export type SolanaRpcFetch = (method: string, params: unknown[]) => Promise<unknown>;

export function createSolanaRpcFetch(fetchImpl: typeof fetch = fetch): SolanaRpcFetch {
  const url = rpcUrl("solana");
  return async (method, params) => {
    const response = await fetchImpl(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    });
    if (!response.ok) {
      throw new Error(`Solana RPC HTTP ${response.status}`);
    }
    const body = (await response.json()) as JsonRpcResponse;
    if (body.error) {
      throw new Error(body.error.message || "Solana RPC error");
    }
    return body.result;
  };
}

function amountForOwner(balances: TokenBalance[] | undefined, mint: string, owner: string): bigint {
  let total = BigInt(0);
  for (const row of balances ?? []) {
    if (row.mint !== mint) continue;
    if ((row.owner ?? "") !== owner) continue;
    const raw = row.uiTokenAmount?.amount ?? "0";
    try {
      total += BigInt(raw);
    } catch {
      // ignore malformed
    }
  }
  return total;
}

/**
 * Verify a Solana USDC balance increase for our configured address.
 * Uses postTokenBalances − preTokenBalances for the exact USDC mint and owner.
 */
export async function verifySolanaUsdcTransfer(options: {
  signature: string;
  expectedOwner: string;
  expectedAtomic: bigint;
  rpc?: SolanaRpcFetch;
}): Promise<SolanaVerifyResult> {
  const rpc = options.rpc ?? createSolanaRpcFetch();
  const mint = USDC_SOLANA.mint;
  const owner = options.expectedOwner.trim();

  let tx: SolanaTx | null;
  try {
    tx = (await rpc("getTransaction", [
      options.signature,
      { encoding: "json", commitment: USDC_SOLANA.commitment, maxSupportedTransactionVersion: 0 },
    ])) as SolanaTx | null;
  } catch (error) {
    return {
      ok: false,
      code: "rpc_error",
      message: error instanceof Error ? error.message : "Solana RPC failed",
    };
  }

  if (!tx) {
    return { ok: false, code: "tx_not_found", message: "Transaction not found on Solana." };
  }
  if (!tx.meta || tx.meta.err != null) {
    return { ok: false, code: "tx_failed", message: "Transaction failed on Solana (meta.err is set)." };
  }

  const pre = tx.meta.preTokenBalances ?? [];
  const post = tx.meta.postTokenBalances ?? [];

  const sawMint = [...pre, ...post].some((row) => row.mint === mint);
  if (!sawMint) {
    return {
      ok: false,
      code: "wrong_mint",
      message: `No SPL token balances for USDC mint ${mint}.`,
    };
  }

  const sawOwner = [...pre, ...post].some((row) => row.mint === mint && (row.owner ?? "") === owner);
  if (!sawOwner) {
    return {
      ok: false,
      code: "wrong_owner",
      message: "No USDC token account owned by the configured Agentpedia address.",
    };
  }

  const before = amountForOwner(pre, mint, owner);
  const after = amountForOwner(post, mint, owner);
  const delta = after - before;

  if (delta < options.expectedAtomic) {
    return {
      ok: false,
      code: "underpayment",
      message: `Received delta ${delta} atomic USDC; need at least ${options.expectedAtomic}.`,
    };
  }

  return { ok: true, atomicReceived: delta, slot: tx.slot ?? null };
}
