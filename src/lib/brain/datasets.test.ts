import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { getDataset, listDatasets, loadDatasetCard, readDatasetFile } from "./datasets";

test("dataset card and downloads are available after build", () => {
  if (!existsSync("data/brain-datasets/card.json")) {
    assert.fail("data/brain-datasets/card.json missing; run tools/build_brain_datasets.mjs");
  }
  const card = loadDatasetCard();
  assert.ok(card);
  assert.equal(card?.version, "v1");
  assert.ok((card?.datasets.length ?? 0) >= 3);

  const listed = listDatasets();
  assert.ok(listed);
  assert.ok((listed?.datasets.length ?? 0) >= 3);

  const skillsId = listed!.datasets.find((d) => d.id.includes("skills"))!.id;
  const detail = getDataset(skillsId);
  assert.ok(detail);
  assert.ok((detail!.dataset.count as number) > 0);

  const file = readDatasetFile(skillsId);
  assert.ok(file);
  const first = file!.body.trim().split("\n")[0];
  const row = JSON.parse(first) as { license: string; attribution: unknown; when_to_use?: string };
  assert.ok(row.license);
  assert.ok(row.attribution);
});

test("instruction-response dataset rows look like pairs", () => {
  const listed = listDatasets();
  assert.ok(listed);
  const id = listed!.datasets.find((d) => d.id.includes("instruction-response"))!.id;
  const file = readDatasetFile(id);
  assert.ok(file);
  if (file!.count === 0) return;
  const row = JSON.parse(file!.body.trim().split("\n")[0]) as { instruction: string; response: string; license: string };
  assert.ok(row.instruction);
  assert.ok(row.response);
  assert.ok(row.license);
});
