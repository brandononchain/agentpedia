"use client";

import { useEffect, useMemo, useState } from "react";
import { CopyButton } from "@/components/copy-button";

type Pack = { id: string; label: string; usd: number; credits: number; note: string };
type Audit = { id: string; label: string; usd: number; note: string };
type NetworkInfo = {
  configured: boolean;
  address: string | null;
  usdc?: string;
  mint?: string;
  decimals: number;
};

type CheckoutConfig = {
  creditUnit: { description: string };
  networks: { base: NetworkInfo; solana: NetworkInfo };
  packs: Pack[];
  audits: Audit[];
  enterprise: { label: string; price: string; note: string };
  fee: string;
  notice: string;
};

type CreatedOrder = {
  order: {
    id: string;
    kind: string;
    label: string;
    network: "base" | "solana";
    credits: number | null;
    expectedAtomic: string;
    expiresAt: string;
  };
  payTo: string;
  amountUsdc: string;
  instructions: string;
};

type VerifyResult = {
  creditBalance: number | null;
  apiKey: string | null;
  message: string;
};

type Step = "pick" | "pay" | "done";

export function CreditTopUp() {
  const [config, setConfig] = useState<CheckoutConfig | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [kind, setKind] = useState<"credits" | "audit">("credits");
  const [packId, setPackId] = useState("starter");
  const [auditId, setAuditId] = useState("verified");
  const [network, setNetwork] = useState<"base" | "solana">("base");
  const [targetApiKey, setTargetApiKey] = useState("");
  const [orgNote, setOrgNote] = useState("");
  const [txId, setTxId] = useState("");
  const [step, setStep] = useState<Step>("pick");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState<CreatedOrder | null>(null);
  const [verified, setVerified] = useState<VerifyResult | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/v1/checkout/config")
      .then(async (res) => {
        if (!res.ok) throw new Error("Could not load checkout config.");
        return (await res.json()) as CheckoutConfig;
      })
      .then((data) => {
        if (cancelled) return;
        setConfig(data);
        if (data.networks.base.configured) setNetwork("base");
        else if (data.networks.solana.configured) setNetwork("solana");
      })
      .catch((err: unknown) => {
        if (!cancelled) setLoadError(err instanceof Error ? err.message : "Checkout unavailable.");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const networkReady = useMemo(() => {
    if (!config) return false;
    return config.networks[network]?.configured === true;
  }, [config, network]);

  async function createOrder() {
    setBusy(true);
    setError(null);
    try {
      const body =
        kind === "credits"
          ? {
              kind: "credits",
              packId,
              network,
              targetApiKey: targetApiKey.trim() || null,
              orgNote: orgNote.trim() || null,
            }
          : {
              kind: "audit",
              auditId,
              network,
              orgNote: orgNote.trim() || null,
            };
      const res = await fetch("/api/v1/checkout/orders", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error?.message || "Could not create order.");
      }
      setCreated(data as CreatedOrder);
      setStep("pay");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create order.");
    } finally {
      setBusy(false);
    }
  }

  async function verifyPayment() {
    if (!created) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/v1/checkout/verify", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ orderId: created.order.id, txId: txId.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error?.message || "Verification failed.");
      }
      setVerified({
        creditBalance: data.creditBalance ?? null,
        apiKey: data.apiKey ?? null,
        message: data.message,
      });
      setStep("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed.");
    } finally {
      setBusy(false);
    }
  }

  function resetFlow() {
    setStep("pick");
    setCreated(null);
    setVerified(null);
    setTxId("");
    setError(null);
  }

  if (loadError) {
    return (
      <div className="brain-topup">
        <p className="brain-topup-note">{loadError}</p>
      </div>
    );
  }

  if (!config) {
    return (
      <div className="brain-topup">
        <p className="brain-topup-note">Loading prepaid checkout…</p>
      </div>
    );
  }

  const anyConfigured = config.networks.base.configured || config.networks.solana.configured;

  return (
    <div className="brain-topup">
      <p className="brain-topup-lede">
        Prepaid credits in USDC on Base or Solana — {config.fee} fee, no middleman. {config.creditUnit.description}.{" "}
        {config.notice}
      </p>

      {!anyConfigured ? (
        <p className="brain-topup-warn" role="status">
          Checkout is not configured yet. Receiving wallet addresses have not been set (
          <code>AGENTPEDIA_USDC_BASE_ADDRESS</code> / <code>AGENTPEDIA_USDC_SOLANA_ADDRESS</code>). Payments are not
          accepted until those are live.
        </p>
      ) : null}

      {step === "pick" ? (
        <div className="brain-topup-panel">
          <fieldset className="brain-topup-fieldset">
            <legend>What are you buying?</legend>
            <label className="brain-topup-choice">
              <input
                type="radio"
                name="kind"
                checked={kind === "credits"}
                onChange={() => setKind("credits")}
              />
              Credit pack
            </label>
            <label className="brain-topup-choice">
              <input type="radio" name="kind" checked={kind === "audit"} onChange={() => setKind("audit")} />
              Paid audit intent
            </label>
          </fieldset>

          {kind === "credits" ? (
            <fieldset className="brain-topup-fieldset">
              <legend>Credit pack</legend>
              {config.packs.map((pack) => (
                <label key={pack.id} className="brain-topup-choice">
                  <input
                    type="radio"
                    name="pack"
                    checked={packId === pack.id}
                    onChange={() => setPackId(pack.id)}
                  />
                  <span>
                    <strong>{pack.label}</strong> — ${pack.usd} for {pack.credits.toLocaleString("en-US")} credits
                  </span>
                </label>
              ))}
              <p className="brain-topup-note">
                {config.enterprise.label}: {config.enterprise.price}. {config.enterprise.note}.
              </p>
            </fieldset>
          ) : (
            <fieldset className="brain-topup-fieldset">
              <legend>Audit option</legend>
              {config.audits.map((audit) => (
                <label key={audit.id} className="brain-topup-choice">
                  <input
                    type="radio"
                    name="audit"
                    checked={auditId === audit.id}
                    onChange={() => setAuditId(audit.id)}
                  />
                  <span>
                    <strong>{audit.label}</strong> — ${audit.usd.toLocaleString("en-US")}. {audit.note}
                  </span>
                </label>
              ))}
            </fieldset>
          )}

          <fieldset className="brain-topup-fieldset">
            <legend>Network</legend>
            <label className="brain-topup-choice">
              <input
                type="radio"
                name="network"
                checked={network === "base"}
                disabled={!config.networks.base.configured}
                onChange={() => setNetwork("base")}
              />
              Base USDC
              {!config.networks.base.configured ? " (not configured)" : ""}
            </label>
            <label className="brain-topup-choice">
              <input
                type="radio"
                name="network"
                checked={network === "solana"}
                disabled={!config.networks.solana.configured}
                onChange={() => setNetwork("solana")}
              />
              Solana USDC
              {!config.networks.solana.configured ? " (not configured)" : ""}
            </label>
          </fieldset>

          {kind === "credits" ? (
            <label className="brain-topup-field">
              Existing API key to top up (optional)
              <input
                className="field"
                type="text"
                autoComplete="off"
                spellCheck={false}
                placeholder="ap_live_…"
                value={targetApiKey}
                onChange={(event) => setTargetApiKey(event.target.value)}
              />
            </label>
          ) : null}

          <label className="brain-topup-field">
            Org or contact note (optional)
            <input
              className="field"
              type="text"
              maxLength={200}
              value={orgNote}
              onChange={(event) => setOrgNote(event.target.value)}
            />
          </label>

          {error ? (
            <p className="brain-topup-error" role="alert">
              {error}
            </p>
          ) : null}

          <button
            type="button"
            className="solid-button"
            disabled={busy || !networkReady}
            onClick={() => void createOrder()}
          >
            {busy ? "Creating order…" : "Create payment order"}
          </button>
        </div>
      ) : null}

      {step === "pay" && created ? (
        <div className="brain-topup-panel">
          <h3 className="brain-topup-heading">{created.order.label}</h3>
          <p className="brain-topup-note">{created.instructions}</p>
          <dl className="brain-topup-facts">
            <div>
              <dt>Network</dt>
              <dd>{created.order.network === "base" ? "Base (USDC)" : "Solana (USDC)"}</dd>
            </div>
            <div>
              <dt>Exact amount</dt>
              <dd>
                <code>{created.amountUsdc}</code> USDC <CopyButton text={created.amountUsdc} label="Copy amount" />
              </dd>
            </div>
            <div>
              <dt>Pay to</dt>
              <dd className="brain-topup-address">
                <code>{created.payTo}</code> <CopyButton text={created.payTo} label="Copy address" />
              </dd>
            </div>
            <div>
              <dt>Order</dt>
              <dd>
                <code>{created.order.id}</code>
              </dd>
            </div>
            <div>
              <dt>Expires</dt>
              <dd>{new Date(created.order.expiresAt).toLocaleString()}</dd>
            </div>
          </dl>

          <label className="brain-topup-field">
            {created.order.network === "base" ? "Transaction hash" : "Transaction signature"}
            <input
              className="field"
              type="text"
              autoComplete="off"
              spellCheck={false}
              placeholder={created.order.network === "base" ? "0x…" : "Base58 signature"}
              value={txId}
              onChange={(event) => setTxId(event.target.value)}
            />
          </label>

          {error ? (
            <p className="brain-topup-error" role="alert">
              {error}
            </p>
          ) : null}

          <div className="brain-topup-actions">
            <button type="button" className="solid-button" disabled={busy || !txId.trim()} onClick={() => void verifyPayment()}>
              {busy ? "Verifying…" : "Verify payment"}
            </button>
            <button type="button" className="text-button" disabled={busy} onClick={resetFlow}>
              Start over
            </button>
          </div>
        </div>
      ) : null}

      {step === "done" && verified ? (
        <div className="brain-topup-panel">
          <h3 className="brain-topup-heading">Payment verified</h3>
          <p>{verified.message}</p>
          {verified.creditBalance != null ? (
            <p>
              Credit balance: <code>{verified.creditBalance.toLocaleString("en-US")}</code>
            </p>
          ) : null}
          {verified.apiKey ? (
            <div className="brain-topup-key">
              <p>
                Your API key (shown once) <CopyButton text={verified.apiKey} label="Copy key" />
              </p>
              <pre className="snippet">
                <code>{verified.apiKey}</code>
              </pre>
              <p className="brain-topup-warn">Store it now. The server keeps only the sha256 hash.</p>
            </div>
          ) : null}
          <p className="brain-topup-note">
            Check usage with <code>GET /api/v1/usage</code> using your Bearer key.
          </p>
          <button type="button" className="solid-button" onClick={resetFlow}>
            Buy another pack
          </button>
        </div>
      ) : null}
    </div>
  );
}
