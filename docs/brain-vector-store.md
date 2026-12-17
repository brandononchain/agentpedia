# Brain vector store

Brain v2 stores MiniLM embeddings as static build artifacts under `data/brain-embeddings/`.

## Default: static

1. `python3 tools/build_brain_index.py`
2. `node tools/build_brain_embeddings.mjs`
3. Runtime loads `entries.json` and sharded `chunks/*.json`, encodes queries with the same local `Xenova/all-MiniLM-L6-v2` model via `@huggingface/transformers`.

No paid API key. Artifacts are gitignored and rebuilt on `npm run build` / `npm run test:brain`.

## Swap-in: Upstash Vector

The `VectorStore` interface lives in `src/lib/brain/vector-store.ts` (`StaticVectorStore`, `UpstashVectorStore` stub).

To use Upstash later:

1. Create an Upstash Vector index with dimension **384** and cosine distance.
2. `npm install @upstash/vector` (not required today).
3. Upsert vectors from `data/brain-embeddings/entries.json` (and optionally chunks) using the same ids (`skill:name`, `agent:name`, chunk ids).
4. Set:
   - `BRAIN_VECTOR_BACKEND=upstash`
   - `UPSTASH_VECTOR_REST_URL`
   - `UPSTASH_VECTOR_REST_TOKEN`
5. Finish `UpstashVectorStore.query` to call the Upstash client (the class documents the contract).

Query embedding can stay local (current path) or move to a remote embedder later; keep document and query spaces aligned.
