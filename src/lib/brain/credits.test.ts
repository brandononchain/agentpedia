import assert from "node:assert/strict";
import test from "node:test";
import {
  creditBalance,
  deductCredits,
  getCreditBalance,
  resetCreditsMemory,
  setCreditBalanceForTests,
} from "./credits";
import { hashApiKey, resetBrainGuard } from "./guard";

function clearRedisEnv() {
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
}

test("credit ledger starts at zero and accepts deposits", async () => {
  resetBrainGuard();
  resetCreditsMemory();
  clearRedisEnv();
  const hash = hashApiKey(`ap_live_${"c".repeat(32)}`);
  assert.equal(await getCreditBalance(hash), 0);
  assert.equal(await creditBalance(hash, 10), 10);
  assert.equal(await getCreditBalance(hash), 10);
});

test("atomic deduct stops at zero without going negative", async () => {
  resetBrainGuard();
  resetCreditsMemory();
  clearRedisEnv();
  const hash = hashApiKey(`ap_live_${"d".repeat(32)}`);
  setCreditBalanceForTests(hash, 2);
  const first = await deductCredits(hash, 1);
  const second = await deductCredits(hash, 1);
  const third = await deductCredits(hash, 1);
  assert.equal(first.ok, true);
  assert.equal(first.balance, 1);
  assert.equal(second.ok, true);
  assert.equal(second.balance, 0);
  assert.equal(third.ok, false);
  if (!third.ok) {
    assert.equal(third.code, "insufficient_credits");
    assert.equal(third.balance, 0);
  }
});

test("concurrent deducts cannot overspend the same balance", async () => {
  resetBrainGuard();
  resetCreditsMemory();
  clearRedisEnv();
  const hash = hashApiKey(`ap_live_${"e".repeat(32)}`);
  setCreditBalanceForTests(hash, 5);
  const results = await Promise.all(Array.from({ length: 20 }, () => deductCredits(hash, 1)));
  const ok = results.filter((row) => row.ok);
  const failed = results.filter((row) => !row.ok);
  assert.equal(ok.length, 5);
  assert.equal(failed.length, 15);
  assert.equal(await getCreditBalance(hash), 0);
});
