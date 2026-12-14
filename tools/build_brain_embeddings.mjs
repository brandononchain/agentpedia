#!/usr/bin/env node
/**
 * Build data/brain-embeddings/ artifacts for Agentpedia Brain hybrid search.
 *
 * Uses @huggingface/transformers with Xenova/all-MiniLM-L6-v2 (local, free, no API key).
 * Writes:
 *   data/brain-embeddings/meta.json
 *   data/brain-embeddings/entries.json   (entry-level vectors)
 *   data/brain-embeddings/chunks/*.json  (sharded chunk vectors + text)
 *
 * Vectors are float16 base64. Rebuild after the brain index changes.
 * Do not hand-edit these files.
 */

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { pipeline, env } from "@huggingface/transformers";
import { chunkMarkdown } from "./brain_chunk.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const INDEX_PATH = join(ROOT, "data", "brain-index.json");
const OUT_DIR = join(ROOT, "data", "brain-embeddings");
const MODEL_ID = "Xenova/all-MiniLM-L6-v2";
const DIMS = 384;
const SHARD_SIZE = 80;

env.cacheDir = join(ROOT, "data", ".embedding-cache");
env.allowLocalModels = false;

function float32ToBase64F16(vector) {
  const buf = Buffer.alloc(vector.length * 2);
  for (let i = 0; i < vector.length; i += 1) {
    buf.writeUInt16LE(floatToF16Bits(vector[i]), i * 2);
  }
  return buf.toString("base64");
}

function floatToF16Bits(value) {
  const f32 = new Float32Array([value]);
  const u32 = new Uint32Array(f32.buffer)[0];
  const sign = (u32 >>> 16) & 0x8000;
  let exp = ((u32 >>> 23) & 0xff) - 127 + 15;
  let frac = u32 & 0x7fffff;
  if (exp <= 0) {
    if (exp < -10) return sign;
    frac = (frac | 0x800000) >> (1 - exp);
    return sign | (frac >> 13);
  }
  if (exp >= 31) return sign | 0x7c00;
  return sign | (exp << 10) | (frac >> 13);
}

function entryId(entry) {
  return `${entry.kind}:${entry.name}`;
}

function readPrimary(entry) {
  const name = entry.kind === "skill" ? "SKILL.md" : "AGENT.md";
  const path = join(ROOT, entry.sourcePath, name);
  if (!existsSync(path)) return "";
  return readFileSync(path, "utf8");
}

function entryEmbedText(entry, primary) {
  const tags = (entry.tags || []).join(", ");
  const body = primary.replace(/\r\n/g, "\n");
  let stripped = body;
  if (stripped.startsWith("---")) {
    const end = stripped.indexOf("\n---", 3);
    if (end !== -1) stripped = stripped.slice(end + 4);
  }
  const clipped = stripped.trim().slice(0, 4000);
  return [
    entry.title || entry.name,
    entry.description || "",
    tags ? `tags: ${tags}` : "",
    `shelf: ${entry.shelfLabel || entry.shelf || ""} ${entry.subShelfLabel || entry.subShelf || ""}`,
    clipped,
  ]
    .filter(Boolean)
    .join("\n");
}

async function embedAll(extractor, texts) {
  /** @type {Float32Array[]} */
  const vectors = [];
  const batchSize = 16;
  for (let i = 0; i < texts.length; i += batchSize) {
    const batch = texts.slice(i, i + batchSize);
    for (const text of batch) {
      const out = await extractor(text.slice(0, 8000) || "empty", { pooling: "mean", normalize: true });
      vectors.push(Float32Array.from(out.data));
    }
    if ((i + batchSize) % 64 === 0 || i + batchSize >= texts.length) {
      console.log(`  embedded ${Math.min(i + batchSize, texts.length)}/${texts.length}`);
    }
  }
  return vectors;
}

function writeJson(path, value) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${JSON.stringify(value)}\n`, "utf8");
}

async function main() {
  if (!existsSync(INDEX_PATH)) {
    console.error("data/brain-index.json is missing. Run tools/build_brain_index.py first.");
    process.exit(1);
  }

  const index = JSON.parse(readFileSync(INDEX_PATH, "utf8"));
  console.log(`loading ${MODEL_ID}…`);
  const extractor = await pipeline("feature-extraction", MODEL_ID, { dtype: "fp32" });

  const entries = index.entries || [];
  /** @type {{ id: string, kind: string, name: string, text: string }[]} */
  const entryDocs = [];
  /** @type {{ id: string, entryId: string, kind: string, name: string, heading: string, sectionKind: string, text: string }[]} */
  const chunkDocs = [];

  for (const entry of entries) {
    const primary = readPrimary(entry);
    const id = entryId(entry);
    entryDocs.push({ id, kind: entry.kind, name: entry.name, text: entryEmbedText(entry, primary) });
    const chunks = chunkMarkdown(primary);
    chunks.forEach((chunk, offset) => {
      const hash = createHash("sha256").update(`${id}\0${chunk.heading}\0${chunk.text}`).digest("hex").slice(0, 12);
      chunkDocs.push({
        id: `${id}#${hash}`,
        entryId: id,
        kind: entry.kind,
        name: entry.name,
        heading: chunk.heading,
        sectionKind: chunk.kind,
        text: chunk.text.slice(0, 2000),
      });
    });
  }

  console.log(`embedding ${entryDocs.length} entries…`);
  const entryVectors = await embedAll(
    extractor,
    entryDocs.map((doc) => doc.text),
  );

  console.log(`embedding ${chunkDocs.length} chunks…`);
  const chunkVectors = await embedAll(
    extractor,
    chunkDocs.map((doc) => `${doc.heading}\n${doc.text}`),
  );

  if (existsSync(OUT_DIR)) rmSync(OUT_DIR, { recursive: true, force: true });
  mkdirSync(join(OUT_DIR, "chunks"), { recursive: true });

  const entryRecords = entryDocs.map((doc, i) => ({
    id: doc.id,
    kind: doc.kind,
    name: doc.name,
    vector: float32ToBase64F16(entryVectors[i]),
  }));

  const chunkRecords = chunkDocs.map((doc, i) => ({
    id: doc.id,
    entryId: doc.entryId,
    kind: doc.kind,
    name: doc.name,
    heading: doc.heading,
    sectionKind: doc.sectionKind,
    text: doc.text,
    vector: float32ToBase64F16(chunkVectors[i]),
  }));

  const shardCount = Math.max(1, Math.ceil(chunkRecords.length / SHARD_SIZE));
  /** @type {string[]} */
  const shards = [];
  for (let s = 0; s < shardCount; s += 1) {
    const slice = chunkRecords.slice(s * SHARD_SIZE, (s + 1) * SHARD_SIZE);
    const name = `shard-${String(s).padStart(3, "0")}.json`;
    shards.push(name);
    writeJson(join(OUT_DIR, "chunks", name), { schema: "agentpedia.brain-chunks.v1", chunks: slice });
  }

  writeJson(join(OUT_DIR, "entries.json"), {
    schema: "agentpedia.brain-entry-vectors.v1",
    model: MODEL_ID,
    dims: DIMS,
    encoding: "base64-f16",
    entries: entryRecords,
  });

  const meta = {
    schema: "agentpedia.brain-embeddings.v1",
    version: index.version,
    generatedAt: new Date().toISOString(),
    model: MODEL_ID,
    dims: DIMS,
    encoding: "base64-f16",
    entryCount: entryRecords.length,
    chunkCount: chunkRecords.length,
    shards,
    vectorBackend: "static",
    notes:
      "Default store is static JSON under data/brain-embeddings. To swap in Upstash Vector, set BRAIN_VECTOR_BACKEND=upstash and UPSTASH_VECTOR_REST_URL / UPSTASH_VECTOR_REST_TOKEN, then upsert the same ids from this build.",
  };
  writeJson(join(OUT_DIR, "meta.json"), meta);
  console.log(
    `wrote data/brain-embeddings (${entryRecords.length} entries, ${chunkRecords.length} chunks, ${shards.length} shards)`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
