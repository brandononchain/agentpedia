import assert from "node:assert/strict";
import test from "node:test";
import { setCreditBalanceForTests, resetCreditsMemory } from "./credits";
import { guardRequest, hashApiKey, rememberKeyForTests, resetBrainGuard } from "./guard";

function request(headers: Record<string, string> = {}) {
  return new Request("https://agentpedia.sh/api/v1/skills/search", { headers });
}

test("anonymous callers stop at 100 a day", async () => {
  resetBrainGuard();
  resetCreditsMemory();
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  for (let index = 0; index < 100; index += 1) {
    const result = await guardRequest(request({ "x-forwarded-for": "203.0.113.9" }));
    assert.equal(result.ok, true, `call ${index}`);
  }
  const blocked = await guardRequest(request({ "x-forwarded-for": "203.0.113.9" }));
  assert.equal(blocked.ok, false);
  if (!blocked.ok) {
    assert.equal(blocked.status, 429);
    assert.equal(blocked.limit?.name, "daily");
    assert.match(blocked.message, /Daily limit of 100/);
  }
});

test("a key is metered against the monthly plan", async () => {
  resetBrainGuard();
  resetCreditsMemory();
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  const raw = `ap_live_${"a".repeat(32)}`;
  rememberKeyForTests(raw, {
    org: "example",
    plan: "enterprise",
    created: "2026-11-21T00:00:00Z",
    last_used: null,
    scopes: ["read"],
    monthlyLimit: 2,
  });
  const first = await guardRequest(request({ authorization: `Bearer ${raw}` }));
  const second = await guardRequest(request({ authorization: `Bearer ${raw}` }));
  const third = await guardRequest(request({ authorization: `Bearer ${raw}` }));
  assert.equal(first.ok, true);
  assert.equal(second.ok, true);
  assert.equal(third.ok, false);
  if (!third.ok) {
    assert.equal(third.status, 402);
    assert.equal(third.code, "insufficient_credits");
    assert.match(third.message, /enterprise/);
    assert.match(third.message, /Top up/);
  }
});

test("after monthly quota, prepaid credits keep the key alive", async () => {
  resetBrainGuard();
  resetCreditsMemory();
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  const raw = `ap_live_${"h".repeat(32)}`;
  rememberKeyForTests(raw, {
    org: "topup-org",
    plan: "enterprise",
    created: "2026-11-21T00:00:00Z",
    last_used: null,
    scopes: ["read"],
    monthlyLimit: 1,
  });
  setCreditBalanceForTests(hashApiKey(raw), 2);
  const first = await guardRequest(request({ authorization: `Bearer ${raw}` }));
  const second = await guardRequest(request({ authorization: `Bearer ${raw}` }));
  const third = await guardRequest(request({ authorization: `Bearer ${raw}` }));
  const fourth = await guardRequest(request({ authorization: `Bearer ${raw}` }));
  assert.equal(first.ok, true);
  assert.equal(second.ok, true);
  assert.equal(third.ok, true);
  assert.equal(fourth.ok, false);
  if (second.ok) assert.equal(second.usage.window, "credits");
  if (!fourth.ok) assert.equal(fourth.status, 402);
});

test("credits plan keys deduct atomically and return 402 when empty", async () => {
  resetBrainGuard();
  resetCreditsMemory();
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  const raw = `ap_live_${"i".repeat(32)}`;
  rememberKeyForTests(raw, {
    org: "prepaid",
    plan: "credits",
    created: "2026-11-21T00:00:00Z",
    last_used: null,
    scopes: ["read"],
  });
  setCreditBalanceForTests(hashApiKey(raw), 1);
  const ok = await guardRequest(request({ authorization: `Bearer ${raw}` }));
  const blocked = await guardRequest(request({ authorization: `Bearer ${raw}` }));
  assert.equal(ok.ok, true);
  if (ok.ok) {
    assert.equal(ok.credits, 0);
    assert.equal(ok.usage.window, "credits");
  }
  assert.equal(blocked.ok, false);
  if (!blocked.ok) {
    assert.equal(blocked.status, 402);
    assert.equal(blocked.code, "insufficient_credits");
  }
});

test("a revoked key is rejected", async () => {
  resetBrainGuard();
  const raw = `ap_live_${"b".repeat(32)}`;
  rememberKeyForTests(raw, {
    org: "example",
    plan: "builder",
    created: "2026-11-21T00:00:00Z",
    last_used: null,
    scopes: ["read"],
    revoked: true,
  });
  const result = await guardRequest(request({ authorization: `Bearer ${raw}` }));
  assert.equal(result.ok, false);
  if (!result.ok) assert.equal(result.status, 401);
});
