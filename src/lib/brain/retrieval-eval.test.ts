import assert from "node:assert/strict";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { loadBrainIndex } from "./index";
import { searchEntries, searchEntriesBm25 } from "./search";

type Case = { query: string; expect: string };

const cases = JSON.parse(readFileSync("tools/tests/brain_retrieval_eval.json", "utf8")) as Case[];

function metrics(rankings: string[][], expect: string[]) {
  let hits = 0;
  let mrr = 0;
  rankings.forEach((names, i) => {
    const target = expect[i];
    const rank = names.indexOf(target);
    if (rank >= 0 && rank < 5) hits += 1;
    if (rank >= 0) mrr += 1 / (rank + 1);
  });
  return {
    recallAt5: hits / rankings.length,
    mrr: mrr / rankings.length,
    hits,
    total: rankings.length,
  };
}

test("retrieval eval reports recall@5 and MRR before (bm25) and after (hybrid)", async () => {
  assert.ok(cases.length >= 40, `need at least 40 eval queries, have ${cases.length}`);
  const index = loadBrainIndex();

  const beforeRankings: string[][] = [];
  const afterRankings: string[][] = [];
  const expects = cases.map((item) => item.expect);

  for (const item of cases) {
    const before = searchEntriesBm25({ query: item.query, limit: 5 }, index).map((hit) => hit.name);
    const after = (await searchEntries({ query: item.query, limit: 5, mode: "hybrid" }, index)).map((hit) => hit.name);
    beforeRankings.push(before);
    afterRankings.push(after);
  }

  const before = metrics(beforeRankings, expects);
  const after = metrics(afterRankings, expects);

  const report = {
    generatedAt: new Date().toISOString(),
    cases: cases.length,
    before: { mode: "bm25", ...before },
    after: { mode: "hybrid", ...after },
  };

  const outPath = join("data", "brain-eval", "retrieval-report.json");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  console.log(
    `retrieval eval: before recall@5=${before.recallAt5.toFixed(3)} mrr=${before.mrr.toFixed(3)}; after recall@5=${after.recallAt5.toFixed(3)} mrr=${after.mrr.toFixed(3)}`,
  );

  // Hybrid should not collapse the catalog; keep a floor so CI fails on broken retrieval.
  assert.ok(after.recallAt5 >= 0.85, `hybrid recall@5 too low: ${after.recallAt5}`);
  assert.ok(after.mrr >= 0.7, `hybrid MRR too low: ${after.mrr}`);
  // Prefer hybrid ≥ BM25 on this mixed keyword+paraphrase set (allow tiny float noise).
  assert.ok(after.recallAt5 + 1e-9 >= before.recallAt5 - 0.02, "hybrid recall@5 regressed vs bm25");
  assert.ok(after.mrr + 1e-9 >= before.mrr - 0.02, "hybrid MRR regressed vs bm25");
});
