export type BrainTier = "listed" | "verified" | "certified";
export type BrainGrade = "A" | "B" | "C" | "D";
export type BrainKind = "skill" | "agent" | "any";

export type SearchParams = {
  query: string;
  kind?: BrainKind;
  shelf?: string;
  domain?: string;
  minTier?: BrainTier;
  minGrade?: BrainGrade;
  limit?: number;
};

export type ContextParams = {
  task: string;
  domain?: string;
  shelf?: string;
  tokenBudget?: number;
  minTier?: BrainTier;
  minGrade?: BrainGrade;
  limitSkills?: number;
  limitAgents?: number;
};

export type AgentpediaClientOptions = {
  /** Defaults to https://agentpedia.sh */
  baseUrl?: string;
  /** Optional ap_live_… key */
  apiKey?: string;
  fetch?: typeof fetch;
};

function trimSlash(url: string) {
  return url.replace(/\/$/, "");
}

export class AgentpediaClient {
  readonly baseUrl: string;
  private readonly apiKey?: string;
  private readonly fetchImpl: typeof fetch;

  constructor(options: AgentpediaClientOptions = {}) {
    this.baseUrl = trimSlash(options.baseUrl ?? "https://agentpedia.sh");
    this.apiKey = options.apiKey;
    this.fetchImpl = options.fetch ?? fetch;
  }

  private headers(json = false): HeadersInit {
    const headers: Record<string, string> = {};
    if (json) headers["content-type"] = "application/json";
    if (this.apiKey) headers.authorization = `Bearer ${this.apiKey}`;
    return headers;
  }

  private async request<T>(path: string, init?: RequestInit): Promise<T> {
    const response = await this.fetchImpl(`${this.baseUrl}${path}`, init);
    if (!response.ok) {
      const body = await response.text();
      throw new Error(`Agentpedia ${response.status}: ${body}`);
    }
    return (await response.json()) as T;
  }

  search(params: SearchParams) {
    const url = new URL(`${this.baseUrl}/api/v1/skills/search`);
    url.searchParams.set("query", params.query);
    if (params.kind) url.searchParams.set("kind", params.kind);
    if (params.shelf) url.searchParams.set("shelf", params.shelf);
    if (params.domain) url.searchParams.set("domain", params.domain);
    if (params.minTier) url.searchParams.set("min_tier", params.minTier);
    if (params.minGrade) url.searchParams.set("min_grade", params.minGrade);
    if (params.limit) url.searchParams.set("limit", String(params.limit));
    return this.request<{ query: string; results: unknown[] }>(url.pathname + url.search, {
      headers: this.headers(),
    });
  }

  getSkill(name: string, options: { digest?: string; includeFiles?: boolean } = {}) {
    const url = new URL(`${this.baseUrl}/api/v1/skills/${encodeURIComponent(name)}`);
    if (options.digest) url.searchParams.set("digest", options.digest);
    if (options.includeFiles) url.searchParams.set("include", "files");
    return this.request<Record<string, unknown>>(url.pathname + url.search, { headers: this.headers() });
  }

  getAgent(name: string, options: { digest?: string; includeFiles?: boolean } = {}) {
    const url = new URL(`${this.baseUrl}/api/v1/agents/${encodeURIComponent(name)}`);
    if (options.digest) url.searchParams.set("digest", options.digest);
    if (options.includeFiles) url.searchParams.set("include", "files");
    return this.request<Record<string, unknown>>(url.pathname + url.search, { headers: this.headers() });
  }

  getContext(params: ContextParams) {
    return this.request<Record<string, unknown>>("/api/v1/context", {
      method: "POST",
      headers: this.headers(true),
      body: JSON.stringify({
        task: params.task,
        domain: params.domain,
        shelf: params.shelf,
        token_budget: params.tokenBudget,
        min_tier: params.minTier,
        min_grade: params.minGrade,
        limit_skills: params.limitSkills,
        limit_agents: params.limitAgents,
      }),
    });
  }

  listDatasets() {
    return this.request<Record<string, unknown>>("/api/v1/datasets", { headers: this.headers() });
  }

  getDataset(id: string) {
    return this.request<Record<string, unknown>>(`/api/v1/datasets/${encodeURIComponent(id)}`, {
      headers: this.headers(),
    });
  }

  async downloadDataset(id: string) {
    const response = await this.fetchImpl(`${this.baseUrl}/api/v1/datasets/${encodeURIComponent(id)}/download`, {
      headers: this.headers(),
    });
    if (!response.ok) throw new Error(`Agentpedia ${response.status}: ${await response.text()}`);
    return response.text();
  }

  usage() {
    return this.request<Record<string, unknown>>("/api/v1/usage", { headers: this.headers() });
  }
}

export function createClient(options?: AgentpediaClientOptions) {
  return new AgentpediaClient(options);
}
