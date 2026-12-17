import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@huggingface/transformers", "onnxruntime-node", "sharp"],
  outputFileTracingIncludes: {
    "/api/v1/skills/[name]": ["./skills/**/*", "./data/brain-index.json", "./data/certificates.json", "./data/brain-embeddings/**/*"],
    "/api/v1/agents/[name]": ["./agents/**/*", "./data/brain-index.json", "./data/certificates.json", "./data/brain-embeddings/**/*"],
    "/api/v1/skills/search": ["./data/brain-index.json", "./data/brain-embeddings/**/*", "./data/.embedding-cache/**/*"],
    "/api/v1/context": ["./skills/**/*", "./agents/**/*", "./data/brain-index.json", "./data/brain-embeddings/**/*", "./data/.embedding-cache/**/*"],
    "/api/v1/datasets": ["./data/brain-datasets/**/*"],
    "/api/v1/datasets/[id]": ["./data/brain-datasets/**/*"],
    "/api/v1/datasets/[id]/download": ["./data/brain-datasets/**/*"],
    "/mcp": ["./skills/**/*", "./agents/**/*", "./data/brain-index.json", "./data/certificates.json", "./data/brain-embeddings/**/*", "./data/brain-datasets/**/*", "./data/.embedding-cache/**/*"],
  },
  async rewrites() {
    return [
      { source: "/.well-known/llms.txt", destination: "/llms.txt" },
      { source: "/skills/:name.md", destination: "/raw/skills/:name" },
      { source: "/agents/:name.md", destination: "/raw/agents/:name" },
    ];
  },
  async redirects() {
    return [
      { source: "/index", destination: "/az", permanent: false },
      { source: "/recent-changes", destination: "/changelog", permanent: false },
      { source: "/drops", destination: "/changelog", permanent: false },
      { source: "/shelves/:id", destination: "/category/:id", permanent: false },
      { source: "/domains/:slug", destination: "/domain/:slug", permanent: false },
    ];
  },
};

export default nextConfig;
