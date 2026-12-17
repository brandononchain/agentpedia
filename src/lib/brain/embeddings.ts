import { join } from "node:path";
import { loadEmbeddingMeta } from "@/lib/brain/vector-store";

const MODEL_ID = "Xenova/all-MiniLM-L6-v2";

type Extractor = (text: string, options: { pooling: string; normalize: boolean }) => Promise<{ data: Float32Array | number[] }>;

let extractorPromise: Promise<Extractor> | null = null;

async function loadExtractor(): Promise<Extractor> {
  if (extractorPromise) return extractorPromise;
  extractorPromise = (async () => {
    const { pipeline, env } = await import("@huggingface/transformers");
    env.cacheDir = join(process.cwd(), "data", ".embedding-cache");
    env.allowLocalModels = false;
    const meta = loadEmbeddingMeta();
    const model = meta?.model || MODEL_ID;
    const pipe = await pipeline("feature-extraction", model, { dtype: "fp32" });
    return pipe as unknown as Extractor;
  })();
  return extractorPromise;
}

/** Encode a query with the same local MiniLM model used at build time. Lazy-loads once per isolate. */
export async function encodeQuery(text: string): Promise<Float32Array | null> {
  const trimmed = text.trim();
  if (!trimmed) return null;
  try {
    const extractor = await loadExtractor();
    const out = await extractor(trimmed.slice(0, 8000), { pooling: "mean", normalize: true });
    return Float32Array.from(out.data);
  } catch {
    return null;
  }
}

export function resetEmbeddingRuntime() {
  extractorPromise = null;
}
