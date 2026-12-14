import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { loadBrainIndex } from "./index";
import { searchEntries, searchEntriesBm25 } from "./search";

type Case = { query: string; expect: string };

const easy = JSON.parse(readFileSync("tools/tests/brain_retrieval_eval.json", "utf8")) as Case[];
const hard = JSON.parse(readFileSync("tools/tests/brain_retrieval_hard.json", "utf8")) as Case[];

function metrics(rankings: string[][], expect: string[]) {
  let hit1 = 0;
  let hit5 = 0;
  let mrr = 0;
  rankings.forEach((names, i) => {
    const target = expect[i];
    const rank = names.indexOf(target);
    if (rank === 0) hit1 += 1;
    if (rank >= 0 && rank < 5) hit5 += 1;
    if (rank >= 0) mrr += 1 / (rank + 1);
  });
  return {
    recallAt1: hit1 / rankings.length,
    recallAt5: hit5 / rankings.length,
    mrr: mrr / rankings.length,
    hitsAt1: hit1,
    hitsAt5: hit5,
    total: rankings.length,
  };
}

async function evaluateSet(label: string, cases: Case[]) {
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

  return {
    label,
    cases: cases.length,
    before: { mode: "bm25", ...metrics(beforeRankings, expects) },
    after: { mode: "hybrid", ...metrics(afterRankings, expects) },
  };
}

test("retrieval eval reports recall@1/@5 and MRR on easy and hard held-out sets", async () => {
  assert.ok(easy.length >= 40, `easy set needs ≥40, have ${easy.length}`);
  assert.ok(hard.length >= 60, `hard set needs ≥60, have ${hard.length}`);

  const easyReport = await evaluateSet("easy", easy);
  const hardReport = await evaluateSet("hard-held-out", hard);

  const report = {
    generatedAt: new Date().toISOString(),
    indexVersion: loadBrainIndex().version,
    sets: [easyReport, hardReport],
  };

  const outPath = join("data", "brain-eval", "retrieval-report.json");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  writeFileSync("tools/tests/brain_retrieval_report.snapshot.json", `${JSON.stringify(report, null, 2)}\n`, "utf8");

  for (const set of report.sets) {
    console.log(
      `${set.label}: bm25 R@1=${set.before.recallAt1.toFixed(3)} R@5=${set.before.recallAt5.toFixed(3)} MRR=${set.before.mrr.toFixed(3)} | hybrid R@1=${set.after.recallAt1.toFixed(3)} R@5=${set.after.recallAt5.toFixed(3)} MRR=${set.after.mrr.toFixed(3)}`,
    );
  }

  // Floors only — hybrid may lose on a set; we still require non-collapsed retrieval.
  assert.ok(easyReport.after.recallAt5 >= 0.7, `easy hybrid recall@5 too low: ${easyReport.after.recallAt5}`);
  assert.ok(hardReport.after.recallAt5 >= 0.35, `hard hybrid recall@5 too low: ${hardReport.after.recallAt5}`);
});
