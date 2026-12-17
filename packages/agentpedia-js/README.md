# @agentpedia/brain (TypeScript)

Unpublished typed client for the Agentpedia Brain REST API.

```ts
import { createClient } from "../packages/agentpedia-js/src/index.ts";

const brain = createClient({
  baseUrl: "https://agentpedia.sh",
  // apiKey: "ap_live_...",
});

const { results } = await brain.search({ query: "profile a csv", limit: 5 });
const pack = await brain.getContext({ task: "triage a failing CI log", tokenBudget: 1800 });
const datasets = await brain.listDatasets();
```

MCP remains at `https://agentpedia.sh/mcp`. This package is HTTP-only.
