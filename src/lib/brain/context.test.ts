import assert from "node:assert/strict";
import test from "node:test";
import { buildContextPack, contextEtag } from "./context";

test("context pack is deterministic and cacheable for the same task", async () => {
  const input = {
    task: "profile a csv and summarize numeric columns",
    tokenBudget: 1200,
    limitSkills: 3,
    limitAgents: 1,
  };
  const a = await buildContextPack(input);
  const b = await buildContextPack(input);
  assert.equal(a.cacheKey, b.cacheKey);
  assert.equal(contextEtag(a), contextEtag(b));
  assert.equal(a.preamble, b.preamble);
  assert.deepEqual(
    a.chapters.map((c) => `${c.slug}:${c.heading}`),
    b.chapters.map((c) => `${c.slug}:${c.heading}`),
  );
  assert.ok(a.skills.length >= 1);
  assert.ok(a.citations.length === a.skills.length + a.agents.length);
  assert.ok(a.usage.tokensUsed <= a.usage.tokenBudget);
  assert.ok(a.preamble.toLowerCase().includes("untrusted"));
  for (const citation of a.citations) {
    assert.ok(citation.digest.startsWith("sha256:"));
    assert.ok(citation.slug);
    assert.ok(citation.version);
  }
});

test("token budget trims chapters", async () => {
  const tight = await buildContextPack({
    task: "write release notes from a changelog",
    tokenBudget: 250,
    limitSkills: 2,
    limitAgents: 0,
  });
  const roomy = await buildContextPack({
    task: "write release notes from a changelog",
    tokenBudget: 4000,
    limitSkills: 2,
    limitAgents: 0,
  });
  assert.ok(tight.usage.tokensUsed <= 250);
  assert.ok(roomy.chapters.length >= tight.chapters.length);
});
