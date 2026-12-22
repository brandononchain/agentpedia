/** Official USDC contracts (6 decimals) and Agentpedia receiving addresses from env. */

export const USDC_DECIMALS = 6;

export const USDC_BASE = {
  network: "base" as const,
  chainId: 8453,
  caip2: "eip155:8453",
  /** Base mainnet USDC */
  contract: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
  defaultRpc: "https://mainnet.base.org",
  /** ERC-20 Transfer(address,address,uint256) */
  transferTopic: "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef",
  minConfirmations: 1,
};

export const USDC_SOLANA = {
  network: "solana" as const,
  /** Solana mainnet USDC mint */
  mint: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
  defaultRpc: "https://api.mainnet-beta.solana.com",
  commitment: "confirmed" as const,
};

export type CheckoutNetwork = "base" | "solana";

export function normalizeEvmAddress(address: string) {
  return address.trim().toLowerCase();
}

export function isEvmAddress(value: string) {
  return /^0x[a-fA-F0-9]{40}$/.test(value.trim());
}

/** Loose Solana base58 address check (32–44 chars). */
export function isSolanaAddress(value: string) {
  return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(value.trim());
}

export function receivingAddress(network: CheckoutNetwork): string | null {
  if (network === "base") {
    const value = process.env.AGENTPEDIA_USDC_BASE_ADDRESS?.trim();
    if (!value || !isEvmAddress(value)) return null;
    return normalizeEvmAddress(value);
  }
  const value = process.env.AGENTPEDIA_USDC_SOLANA_ADDRESS?.trim();
  if (!value || !isSolanaAddress(value)) return null;
  return value.trim();
}

export function checkoutConfigured(): { base: boolean; solana: boolean; any: boolean } {
  const base = receivingAddress("base") !== null;
  const solana = receivingAddress("solana") !== null;
  return { base, solana, any: base || solana };
}

export function rpcUrl(network: CheckoutNetwork): string {
  if (network === "base") {
    return process.env.BASE_RPC_URL?.trim() || USDC_BASE.defaultRpc;
  }
  return process.env.SOLANA_RPC_URL?.trim() || USDC_SOLANA.defaultRpc;
}

export function normalizeTxId(network: CheckoutNetwork, txId: string): string {
  const trimmed = txId.trim();
  if (network === "base") {
    const hex = trimmed.toLowerCase();
    if (!/^0x[a-f0-9]{64}$/.test(hex)) {
      throw new Error("Base transaction hash must be 0x followed by 64 hex characters.");
    }
    return hex;
  }
  if (!/^[1-9A-HJ-NP-Za-km-z]{64,128}$/.test(trimmed)) {
    throw new Error("Solana signature must be a base58 transaction signature.");
  }
  return trimmed;
}

/** Pack USD + unique micro-suffix (1..9999 atomic units) so concurrent orders stay distinct. */
export function uniqueExpectedAtomic(usd: number, orderId: string): bigint {
  const base = BigInt(Math.round(usd * 1_000_000));
  let hash = 0;
  for (let i = 0; i < orderId.length; i += 1) {
    hash = (hash * 31 + orderId.charCodeAt(i)) >>> 0;
  }
  const suffix = BigInt((hash % 9999) + 1);
  return base + suffix;
}

export function formatUsdc(atomic: bigint): string {
  const zero = BigInt(0);
  const scale = BigInt(1_000_000);
  const negative = atomic < zero;
  const value = negative ? -atomic : atomic;
  const whole = value / scale;
  const frac = (value % scale).toString().padStart(6, "0");
  return `${negative ? "-" : ""}${whole}.${frac}`;
}
