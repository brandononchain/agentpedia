import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Pluggable vector store for Brain hybrid search.
 *
 * Default: StaticVectorStore over data/brain-embeddings (build-time artifacts).
 * Swap-in: set BRAIN_VECTOR_BACKEND=upstash with UPSTASH_VECTOR_REST_URL and
 * UPSTASH_VECTOR_REST_TOKEN. Upsert the same entry/chunk ids from the embedding
 * build (see data/brain-embeddings/meta.json notes). Query still embeds locally
 * unless you point encodeQuery at another provider later.
 */

export type VectorRecord = {
  id: string;
  vector: Float32Array;
  metadata: Record<string, string>;
};

export type VectorQueryHit = {
  id: string;
  score: number;
  metadata: Record<string, string>;
};

export type VectorStore = {
  readonly name: string;
  ready(): boolean;
  query(vector: Float32Array, options?: { topK?: number; prefix?: string }): Promise<VectorQueryHit[]>;
  get(id: string): VectorRecord | null;
};

export type EmbeddingMeta = {
  schema: string;
  version: string;
  model: string;
  dims: number;
  encoding: string;
  entryCount: number;
  chunkCount: number;
  shards: string[];
  vectorBackend?: string;
  notes?: string;
};

export type ChunkRecord = {
  id: string;
  entryId: string;
  kind: string;
  name: string;
  heading: string;
  sectionKind: string;
  text: string;
  vector: Float32Array;
};

function embeddingsRoot() {
  return join(process.cwd(), "data", "brain-embeddings");
}

export function f16Base64ToFloat32(encoded: string, dims: number): Float32Array {
  const buf = Buffer.from(encoded, "base64");
  const out = new Float32Array(dims);
  for (let i = 0; i < dims; i += 1) {
    out[i] = f16BitsToFloat(buf.readUInt16LE(i * 2));
  }
  return out;
}

function f16BitsToFloat(bits: number) {
  const sign = (bits & 0x8000) << 16;
  let exp = (bits >> 10) & 0x1f;
  let frac = bits & 0x3ff;
  if (exp === 0) {
    if (frac === 0) return sign ? -0 : 0;
    exp = 127 - 15 + 1;
    while ((frac & 0x400) === 0) {
      frac <<= 1;
      exp -= 1;
    }
    frac &= 0x3ff;
    const u32 = sign | (exp << 23) | (frac << 13);
    return new Float32Array(new Uint32Array([u32]).buffer)[0];
  }
  if (exp === 31) {
    const u32 = sign | 0x7f800000 | (frac << 13);
    return new Float32Array(new Uint32Array([u32]).buffer)[0];
  }
  const u32 = sign | ((exp + (127 - 15)) << 23) | (frac << 13);
  return new Float32Array(new Uint32Array([u32]).buffer)[0];
}

export function cosineSimilarity(a: Float32Array, b: Float32Array) {
  const n = Math.min(a.length, b.length);
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < n; i += 1) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  if (na === 0 || nb === 0) return 0;
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

let cachedMeta: EmbeddingMeta | null | undefined;
let cachedEntries: Map<string, VectorRecord> | null = null;
let cachedChunks: Map<string, ChunkRecord> | null = null;
let chunksLoaded = false;

export function loadEmbeddingMeta(): EmbeddingMeta | null {
  if (cachedMeta !== undefined) return cachedMeta;
  const path = join(embeddingsRoot(), "meta.json");
  if (!existsSync(path)) {
    cachedMeta = null;
    return null;
  }
  cachedMeta = JSON.parse(readFileSync(path, "utf8")) as EmbeddingMeta;
  return cachedMeta;
}

export function loadEntryVectorsSafe(): Map<string, VectorRecord> {
  return loadEntryVectors();
}

function loadEntryVectors(): Map<string, VectorRecord> {
  if (cachedEntries) return cachedEntries;
  const map = new Map<string, VectorRecord>();
  const meta = loadEmbeddingMeta();
  const path = join(embeddingsRoot(), "entries.json");
  if (!meta || !existsSync(path)) {
    cachedEntries = map;
    return map;
  }
  const raw = JSON.parse(readFileSync(path, "utf8")) as {
    dims: number;
    entries: { id: string; kind: string; name: string; vector: string }[];
  };
  for (const entry of raw.entries || []) {
    map.set(entry.id, {
      id: entry.id,
      vector: f16Base64ToFloat32(entry.vector, raw.dims || meta.dims),
      metadata: { kind: entry.kind, name: entry.name, type: "entry" },
    });
  }
  cachedEntries = map;
  return map;
}

export function loadChunkRecords(): Map<string, ChunkRecord> {
  if (cachedChunks && chunksLoaded) return cachedChunks;
  const map = new Map<string, ChunkRecord>();
  const meta = loadEmbeddingMeta();
  if (!meta) {
    cachedChunks = map;
    chunksLoaded = true;
    return map;
  }
  for (const shard of meta.shards || []) {
    const path = join(embeddingsRoot(), "chunks", shard);
    if (!existsSync(path)) continue;
    const raw = JSON.parse(readFileSync(path, "utf8")) as {
      chunks: {
        id: string;
        entryId: string;
        kind: string;
        name: string;
        heading: string;
        sectionKind: string;
        text: string;
        vector: string;
      }[];
    };
    for (const chunk of raw.chunks || []) {
      map.set(chunk.id, {
        id: chunk.id,
        entryId: chunk.entryId,
        kind: chunk.kind,
        name: chunk.name,
        heading: chunk.heading,
        sectionKind: chunk.sectionKind,
        text: chunk.text,
        vector: f16Base64ToFloat32(chunk.vector, meta.dims),
      });
    }
  }
  cachedChunks = map;
  chunksLoaded = true;
  return map;
}

export class StaticVectorStore implements VectorStore {
  readonly name = "static";

  ready() {
    return loadEmbeddingMeta() !== null && loadEntryVectors().size > 0;
  }

  get(id: string) {
    return loadEntryVectors().get(id) ?? null;
  }

  async query(vector: Float32Array, options: { topK?: number; prefix?: string } = {}) {
    const topK = options.topK ?? 20;
    const entries = loadEntryVectors();
    const hits: VectorQueryHit[] = [];
    for (const record of entries.values()) {
      if (options.prefix && !record.id.startsWith(options.prefix)) continue;
      hits.push({
        id: record.id,
        score: cosineSimilarity(vector, record.vector),
        metadata: record.metadata,
      });
    }
    hits.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
    return hits.slice(0, topK);
  }
}

/**
 * Optional Upstash Vector backend.
 * Install `@upstash/vector`, set BRAIN_VECTOR_BACKEND=upstash plus
 * UPSTASH_VECTOR_REST_URL / UPSTASH_VECTOR_REST_TOKEN, then upsert vectors from
 * data/brain-embeddings. Until the client is wired, queries fall back to static.
 */
export class UpstashVectorStore implements VectorStore {
  readonly name = "upstash";

  ready() {
    return Boolean(process.env.UPSTASH_VECTOR_REST_URL && process.env.UPSTASH_VECTOR_REST_TOKEN);
  }

  get() {
    return null;
  }

  async query(_vector: Float32Array, options: { topK?: number; prefix?: string } = {}): Promise<VectorQueryHit[]> {
    void options;
    throw new Error(
      "Upstash Vector is configured but @upstash/vector is not wired in this build. Use BRAIN_VECTOR_BACKEND=static or install and wire @upstash/vector.",
    );
  }
}

let defaultStore: VectorStore | null = null;

/**
 * Returns the active vector store. Default is StaticVectorStore.
 * To use Upstash later: install `@upstash/vector`, implement query() against your
 * index (see UpstashVectorStore), set BRAIN_VECTOR_BACKEND=upstash, and upsert
 * ids from data/brain-embeddings.
 */
export function getVectorStore(): VectorStore {
  if (defaultStore) return defaultStore;
  defaultStore = new StaticVectorStore();
  return defaultStore;
}

export function resetVectorStoreCache() {
  defaultStore = null;
  cachedMeta = undefined;
  cachedEntries = null;
  cachedChunks = null;
  chunksLoaded = false;
}
