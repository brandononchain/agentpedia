import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { loadBrainIndex } from "./index";
import { searchEntries, searchEntriesBm25 } from "./search";
import { cosineSimilarity, f16Base64ToFloat32, getVectorStore, loadEmbeddingMeta } from "./vector-store";

test("vector store interface is ready when embeddings are built", { skip: !existsSync("data/brain-embeddings/meta.json") }, () => {
  const meta = loadEmbeddingMeta();
  assert.ok(meta);
  assert.equal(meta?.dims, 384);
  assert.ok((meta?.entryCount ?? 0) > 0);
  assert.ok(getVectorStore().ready());
});

test("float16 round-trip preserves cosine direction", () => {
  const original = Float32Array.from([0.1, -0.2, 0.3, 0.0, 0.5]);
  // encode via the same path as the builder
  const buf = Buffer.alloc(original.length * 2);
  for (let i = 0; i < original.length; i += 1) {
    const f32 = new Float32Array([original[i]]);
    const u32 = new Uint32Array(f32.buffer)[0];
    const sign = (u32 >>> 16) & 0x8000;
    const exp = ((u32 >>> 23) & 0xff) - 127 + 15;
    const frac = u32 & 0x7fffff;
    let bits = sign;
    if (exp <= 0) bits = sign;
    else if (exp >= 31) bits = sign | 0x7c00;
    else bits = sign | (exp << 10) | (frac >> 13);
    buf.writeUInt16LE(bits, i * 2);
  }
  const decoded = f16Base64ToFloat32(buf.toString("base64"), original.length);
  assert.ok(cosineSimilarity(original, decoded) > 0.99);
});

test("hybrid search returns ranked hits and keeps trust ordering signals", async () => {
  const index = loadBrainIndex();
  const bm25 = searchEntriesBm25({ query: "profile a csv spreadsheet", limit: 5 }, index);
  const hybrid = await searchEntries({ query: "profile a csv spreadsheet", limit: 5, mode: "hybrid" }, index);
  assert.ok(hybrid.length > 0);
  assert.ok(hybrid.some((hit) => hit.name === "csv-profile") || bm25.some((hit) => hit.name === "csv-profile"));
  assert.ok(hybrid[0].why.some((line) => line.startsWith("tier ")));
  assert.ok(hybrid.every((hit) => hit.digest.startsWith("sha256:")));
});

test("hybrid falls back cleanly when mode is bm25", async () => {
  const index = loadBrainIndex();
  const hits = await searchEntries({ query: "conventional commit message", limit: 3, mode: "bm25" }, index);
  assert.equal(hits[0]?.name, "conventional-commit-check");
});
