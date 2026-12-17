import type { BrainGrade, BrainIndex, BrainKind, BrainTier, SearchHit } from "@/lib/brain/types";
import { encodeQuery } from "@/lib/brain/embeddings";
import { loadBrainIndex } from "@/lib/brain/index";
import { tokenize } from "@/lib/brain/tokenize";
import { gradeAtLeast, tierAtLeast, todayIso, trustFor } from "@/lib/brain/trust";
import { cosineSimilarity, getVectorStore, loadEntryVectorsSafe } from "@/lib/brain/vector-store";
import { absoluteUrl } from "@/lib/site";

const FIELD_INDEX: Record<string, number> = {
  name: 1,
  title: 2,
  description: 3,
  tags: 4,
  shelf: 5,
  body: 6,
};

export type SearchInput = {
  query: string;
  kind?: BrainKind | "any";
  shelf?: string;
  domain?: string;
  minTier?: BrainTier;
  minGrade?: Exclude<BrainGrade, "F">;
  limit?: number;
  today?: string;
  /** Default hybrid when embeddings exist; bm25 forces lexical-only. */
  mode?: "bm25" | "hybrid";
};

function idf(docCount: number, df: number) {
  return Math.log(1 + (docCount - df + 0.5) / (df + 0.5));
}

function formatFactor(value: number) {
  return Number.isInteger(value) ? String(value) : String(Math.round(value * 100) / 100);
}

type ScoredDoc = {
  relevance: number;
  fields: Set<string>;
  vector?: number;
};

/** Pure BM25 relevance map (doc index → score). Exported for evals. */
export function bm25Scores(query: string, index: BrainIndex): Map<number, { relevance: number; fields: Set<string> }> {
  const terms = [...new Set(tokenize(query))];
  const scores = new Map<number, { relevance: number; fields: Set<string> }>();
  if (terms.length === 0) return scores;

  const { k1, b } = index.bm25;
  const weights = index.fieldWeights;
  const fields = index.fields;

  for (const term of terms) {
    const rows = index.postings[term];
    if (!rows?.length) continue;
    const weight = idf(index.docCount, rows.length);
    for (const row of rows) {
      const doc = row[0];
      const entry = index.entries[doc];
      if (!entry) continue;
      let tfWeighted = 0;
      const matched = new Set<string>();
      for (const field of fields) {
        const tf = row[FIELD_INDEX[field] ?? -1] ?? 0;
        if (!tf) continue;
        const dl = entry.fieldLength[field] ?? 0;
        const avg = index.avgFieldLength[field] || 1;
        const normalized = tf / (1 - b + b * (dl / avg));
        tfWeighted += (weights[field] ?? 1) * normalized;
        matched.add(field);
      }
      if (tfWeighted <= 0) continue;
      const relevance = weight * ((tfWeighted * (k1 + 1)) / (tfWeighted + k1));
      const current = scores.get(doc) ?? { relevance: 0, fields: new Set<string>() };
      current.relevance += relevance;
      for (const field of matched) current.fields.add(field);
      scores.set(doc, current);
    }
  }
  return scores;
}

function normalizeMap(values: Map<number, number>) {
  let max = 0;
  for (const value of values.values()) max = Math.max(max, value);
  if (max <= 0) return values;
  const out = new Map<number, number>();
  for (const [key, value] of values) out.set(key, value / max);
  return out;
}

function entryKey(kind: string, name: string) {
  return `${kind}:${name}`;
}

function buildHits(
  scored: Map<number, ScoredDoc>,
  index: BrainIndex,
  input: SearchInput,
  today: string,
): SearchHit[] {
  const kind = input.kind ?? "any";
  const limit = input.limit ?? 10;
  const hits: SearchHit[] = [];

  for (const [doc, data] of scored) {
    const entry = index.entries[doc];
    if (!entry || data.relevance <= 0) continue;
    if (kind !== "any" && entry.kind !== kind) continue;
    if (input.shelf && entry.shelf !== input.shelf) continue;
    if (input.domain && entry.domain !== input.domain) continue;
    const trust = trustFor(entry, today);
    if (!trust) continue;
    if (input.minTier && !tierAtLeast(trust.tier, input.minTier)) continue;
    if (input.minGrade && !gradeAtLeast(entry.grade, input.minGrade)) continue;
    const finalScore = data.relevance * trust.multiplier;
    const why = [...data.fields].sort().map((field) => `matched ${field}`);
    if (data.vector !== undefined) why.push(`vector ${Math.round(data.vector * 1000) / 1000}`);
    why.push(`tier ${trust.tier} x${formatFactor(trust.tierMultiplier)}`);
    why.push(`grade ${entry.grade} x${formatFactor(trust.gradeMultiplier)}`);
    if (trust.warning) why.push("warning x0.8");
    if (trust.lintMultiplier !== 1) why.push(`lint ${entry.lintScore} x0.9`);
    hits.push({
      name: entry.name,
      kind: entry.kind,
      title: entry.title,
      description: entry.description,
      shelf: entry.shelf,
      callNumber: entry.callNumber,
      tier: trust.tier,
      audit: { grade: entry.grade, score: entry.auditScore },
      lint: { score: entry.lintScore },
      digest: entry.digest,
      status: entry.status,
      url: absoluteUrl(entry.url),
      score: Math.round(finalScore * 10000) / 10000,
      warning: trust.warning,
      why,
    });
  }

  hits.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  return hits.slice(0, Math.max(0, limit));
}

/** Lexical BM25 × trust. Sync and used by hybrid + eval baselines. */
export function searchEntriesBm25(input: SearchInput, index: BrainIndex = loadBrainIndex()): SearchHit[] {
  const today = input.today ?? todayIso();
  const lexical = bm25Scores(input.query, index);
  const scored = new Map<number, ScoredDoc>();
  for (const [doc, value] of lexical) {
    scored.set(doc, { relevance: value.relevance, fields: value.fields });
  }
  return buildHits(scored, index, input, today);
}

/** Lexical-heavy fusion keeps keyword precision; vectors lift paraphrases. */
const BM25_WEIGHT = 0.7;
const VECTOR_WEIGHT = 0.3;

/**
 * Hybrid search: BM25 + vector similarity, fused, then × trust.
 * Falls back to BM25 when embeddings are missing or encoding fails.
 * Backward compatible: callers may await this the same way as before when sync.
 */
export async function searchEntries(input: SearchInput, index: BrainIndex = loadBrainIndex()): Promise<SearchHit[]> {
  const today = input.today ?? todayIso();
  const mode = input.mode ?? "hybrid";
  const lexical = bm25Scores(input.query, index);

  if (mode === "bm25") {
    const scored = new Map<number, ScoredDoc>();
    for (const [doc, value] of lexical) {
      scored.set(doc, { relevance: value.relevance, fields: value.fields });
    }
    return buildHits(scored, index, input, today);
  }

  const store = getVectorStore();
  if (!store.ready()) {
    return searchEntriesBm25(input, index);
  }

  const queryVector = await encodeQuery(input.query);
  if (!queryVector) {
    return searchEntriesBm25(input, index);
  }

  const vectorHits = await store.query(queryVector, { topK: Math.max(40, (input.limit ?? 10) * 4) });
  const idToDoc = new Map<string, number>();
  index.entries.forEach((entry, doc) => idToDoc.set(entryKey(entry.kind, entry.name), doc));

  const vectorByDoc = new Map<number, number>();
  for (const hit of vectorHits) {
    const doc = idToDoc.get(hit.id);
    if (doc === undefined) continue;
    vectorByDoc.set(doc, Math.max(0, hit.score));
  }

  // Also score any BM25 candidates missing from the vector top-K via direct cosine when available.
  const entries = loadEntryVectorsSafe();
  for (const doc of lexical.keys()) {
    if (vectorByDoc.has(doc)) continue;
    const entry = index.entries[doc];
    if (!entry) continue;
    const record = entries.get(entryKey(entry.kind, entry.name));
    if (!record) continue;
    vectorByDoc.set(doc, Math.max(0, cosineSimilarity(queryVector, record.vector)));
  }

  const bm25Norm = normalizeMap(new Map([...lexical].map(([doc, value]) => [doc, value.relevance])));
  const vectorNorm = normalizeMap(vectorByDoc);

  const docs = new Set<number>([...bm25Norm.keys(), ...vectorNorm.keys()]);
  const scored = new Map<number, ScoredDoc>();
  for (const doc of docs) {
    const bm = bm25Norm.get(doc) ?? 0;
    const vec = vectorNorm.get(doc) ?? 0;
    const fused = BM25_WEIGHT * bm + VECTOR_WEIGHT * vec;
    if (fused <= 0) continue;
    const fields = lexical.get(doc)?.fields ?? new Set<string>();
    if (vec > 0) fields.add("vector");
    scored.set(doc, { relevance: fused, fields, vector: vectorByDoc.get(doc) });
  }

  return buildHits(scored, index, input, today);
}
