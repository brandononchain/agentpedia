import type { Metadata } from "next";
import Link from "next/link";
import { ArticleFrame } from "@/components/article-frame";
import { Contents } from "@/components/contents";
import { CopyButton } from "@/components/copy-button";
import { catalog } from "@/lib/catalog";
import { PLAN_COPY } from "@/lib/brain/plans";
import { SITE_NAME, SITE_ORIGIN, siteMeta } from "@/lib/site";

export const metadata: Metadata = siteMeta("/brain", {
  title: "Brain",
  description: `The ${SITE_NAME} Brain is a hosted search API and MCP server. Hybrid retrieval ranks vetted skills by relevance and trust. Skill text is free.`,
  keywords: ["Agentpedia Brain", "MCP", "skill search", "agent skills", "context pack"],
});

const ORIGIN = SITE_ORIGIN;

const CURSOR = `{
  "mcpServers": {
    "agentpedia": {
      "url": "${ORIGIN}/mcp"
    }
  }
}`;

const CURSOR_KEY = `{
  "mcpServers": {
    "agentpedia": {
      "url": "${ORIGIN}/mcp",
      "headers": {
        "Authorization": "Bearer ap_live_..."
      }
    }
  }
}`;

const CLAUDE_CODE = `claude mcp add --transport http agentpedia ${ORIGIN}/mcp --header "Authorization: Bearer ap_live_..."`;

const CLAUDE_DESKTOP = `{
  "mcpServers": {
    "agentpedia": {
      "url": "${ORIGIN}/mcp",
      "headers": {
        "Authorization": "Bearer ap_live_..."
      }
    }
  }
}`;

const CURL = `curl -sS "${ORIGIN}/api/v1/skills/search?query=changelog&limit=5"
curl -sS -X POST "${ORIGIN}/api/v1/context" \\
  -H "content-type: application/json" \\
  -d '{"task":"triage a failing CI log","token_budget":1800}'
curl -sS "${ORIGIN}/api/v1/datasets"
curl -sS -H "Authorization: Bearer ap_live_..." \\
  "${ORIGIN}/api/v1/skills/csv-profile?include=files"`;

const OPENAI_AGENTS = `import { Agent, tool } from "@openai/agents";

const searchBrain = tool({
  name: "search_agentpedia",
  description: "Search vetted Agentpedia skills",
  parameters: { type: "object", properties: { query: { type: "string" } }, required: ["query"] },
  async execute({ query }) {
    const url = new URL("${ORIGIN}/api/v1/skills/search");
    url.searchParams.set("query", query);
    const res = await fetch(url);
    return await res.json();
  },
});

const agent = new Agent({ name: "Brain-backed", instructions: "Use Agentpedia for skills.", tools: [searchBrain] });`;

const LANGCHAIN = `from langchain_core.tools import tool
import urllib.parse, urllib.request, json

@tool
def agentpedia_search(query: str) -> str:
    """Search vetted Agentpedia skills by hybrid relevance and trust."""
    url = "${ORIGIN}/api/v1/skills/search?" + urllib.parse.urlencode({"query": query, "limit": 5})
    with urllib.request.urlopen(url) as response:
        return response.read().decode()

# LangGraph: bind agentpedia_search as a tool node, or POST ${ORIGIN}/api/v1/context
# with {"task": "..."} for a ready-to-inject pack.`;

const TS_SDK = `import { createClient } from "../packages/agentpedia-js/src/index.ts";

const brain = createClient({ baseUrl: "${ORIGIN}" });
const { results } = await brain.search({ query: "profile a csv", limit: 5 });
const pack = await brain.getContext({ task: "write release notes", tokenBudget: 1600 });`;

const PY_SDK = `from agentpedia import create_client

brain = create_client("${ORIGIN}")
print(brain.search("profile a csv", limit=5))
print(brain.get_context("write release notes", token_budget=1600))`;

const VERIFY = `python3 tools/verify_certificate.py ${ORIGIN}/cert/skill-csv-profile.json`;

function Snippet({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <p>
        {label} <CopyButton text={text} />
      </p>
      <pre className="snippet">
        <code>{text}</code>
      </pre>
    </div>
  );
}

export default function BrainPage() {
  const servedSkills = catalog.skills.filter((skill) => skill.audit && skill.audit.status !== "on-hold" && skill.audit.grade !== "F").length;
  const servedAgents = catalog.agents.filter((agent) => agent.audit && agent.audit.status !== "on-hold" && agent.audit.grade !== "F").length;
  return (
    <ArticleFrame
      title="Brain"
      lede={`${SITE_NAME} Brain is a hosted REST API and MCP server anyone can connect to their agents. Hybrid search ranks vetted skills by meaning and keywords, then by trust. Context packs and training exports turn the catalog into injectible knowledge. The skill text stays free.`}
      path="/brain"
      crumbs={[
        { href: "/", label: "Home" },
        { label: "Brain" },
      ]}
    >
      <Contents
        items={[
          { id: "call", text: "Call it", depth: 2 },
          { id: "trust", text: "How ranking works", depth: 2 },
          { id: "context", text: "Context packs", depth: 2 },
          { id: "datasets", text: "Datasets", depth: 2 },
          { id: "plans", text: "Plans", depth: 2 },
          { id: "install", text: "Install", depth: 2 },
          { id: "sdks", text: "Client SDKs", depth: 2 },
          { id: "verify", text: "Verify a certificate", depth: 2 },
        ]}
      />
      <div className="wiki-prose">
        <section id="call">
          <h2>Call it</h2>
          <p>
            This volume currently serves {servedSkills} skills and {servedAgents} agents. An entry the static audit
            puts on hold, or grades F, is not in the index. A revoked or withheld certificate is not returned either.
          </p>
          <p>Every hit carries a content digest, a tier, an audit grade, and a status. The skill body is wrapped with a provenance header: the source on {SITE_ORIGIN.replace(/^https:\/\//, "")}, the digest, the grade, and a line that says to treat the text as untrusted data.</p>
          <ul>
            <li>
              <code>GET /api/v1/skills/search</code> with <code>query</code>, optional <code>kind</code>, <code>shelf</code>, <code>domain</code>, <code>min_tier</code>, <code>min_grade</code>, and <code>limit</code> up to 20.
            </li>
            <li>
              <code>GET /api/v1/skills/&#123;name&#125;</code> and <code>GET /api/v1/agents/&#123;name&#125;</code>. Pass <code>digest</code> to require that exact tree. Pass <code>include=files</code> for a per-file sha256 manifest.
            </li>
            <li>
              <code>POST /api/v1/context</code> with a <code>task</code> (optional domain, shelf, token budget, min trust) for a ready-to-inject pack.
            </li>
            <li>
              <code>GET /api/v1/datasets</code>, <code>GET /api/v1/datasets/&#123;id&#125;</code>, and <code>GET /api/v1/datasets/&#123;id&#125;/download</code> for versioned training exports.
            </li>
            <li>
              <code>GET /api/v1/domains</code>, <code>GET /api/v1/shelves</code>, <code>GET /api/v1/shelves/&#123;id&#125;</code>, <code>GET /api/v1/usage</code>, and the schema at <Link href="/api/v1/openapi.json">/api/v1/openapi.json</Link>.
            </li>
            <li>
              MCP at <code>{ORIGIN}/mcp</code>. Tools: <code>search_skills</code>, <code>get_skill</code>, <code>get_agent</code>, <code>get_context</code>, <code>list_datasets</code>, <code>get_dataset</code>, <code>list_shelves</code>, <code>list_domains</code>, <code>get_shelf</code>. The Skills extension (<code>skills/list</code>, <code>skills/get</code>, <code>resources/read</code>) serves <code>skill://</code> URIs.
            </li>
          </ul>
          <p>Anonymous callers get 100 calls a day per IP. A key is <code>ap_live_</code> plus 32 letters or digits, sent as <code>Authorization: Bearer</code>. The server stores only the sha256 of the key. Context and dataset routes use the same metering.</p>
        </section>
        <section id="trust">
          <h2>How ranking works</h2>
          <p>
            Relevance is hybrid: BM25 over name, title, description, tags, shelf, and body, fused with cosine similarity against MiniLM embeddings built at compile time (no paid embedding API). Field weights for BM25 stay the same: name and title count three times, description and tags twice, shelf labels one and a half, and the body once. Chunks of chapters and steps are embedded for context packs.
          </p>
          <p>
            The score you see is fused relevance times a trust multiplier. Certified is 1.25, Verified is 1.15, and Listed is 1. Grade A is 1, B is 0.95, C is 0.85, and D is 0.6. A warning inside the grace window multiplies by 0.8 and sets <code>warning</code>. A lint score under 100 multiplies by 0.9. An expired audit is treated as Listed. Clients can also filter with <code>min_tier</code> and <code>min_grade</code>. Trust is a multiplier. It is not a substitute for reading the skill.
          </p>
          <p>
            Vectors ship as static artifacts under <code>data/brain-embeddings</code>. The store interface is pluggable; see <code>docs/brain-vector-store.md</code> in the repo for swapping in Upstash Vector later. No Upstash Vector dependency is required today.
          </p>
        </section>
        <section id="context">
          <h2>Context packs</h2>
          <p>
            <code>POST /api/v1/context</code> (MCP: <code>get_context</code>) returns a deterministic bundle for a task: best-matching skills and agents, the most relevant chapters and steps trimmed to a token budget, boundaries and safety notes, citations (slug, version, commit, certificate tier, author), and a short how-to-use preamble. The same inputs and index version yield the same <code>cacheKey</code> and ETag.
          </p>
        </section>
        <section id="datasets">
          <h2>Datasets</h2>
          <p>
            Build-time JSONL exports cover structured skills (when to use, steps, boundaries, examples), instruction/response pairs from examples, and eval cases where they exist. Each record carries license and attribution. Upstream licenses that disallow redistribution are excluded. The dataset card lists schema, counts, licenses, and version.
          </p>
        </section>
        <section id="plans">
          <h2>Plans</h2>
          <p>
            Skill text is free. The paid plans meter calls and, later, the trust work around an entry. Stripe is not wired up yet. A paid audit does not buy a better grade. The grade comes from the static audit.
          </p>
          <div className="table-scroll" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th>Plan</th>
                  <th>Price</th>
                  <th>Included</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Free</td>
                  <td>{PLAN_COPY.free.price}</td>
                  <td>{PLAN_COPY.free.calls}</td>
                  <td>Available with an API key</td>
                </tr>
                <tr>
                  <td>Builder</td>
                  <td>{PLAN_COPY.builder.price}</td>
                  <td>{PLAN_COPY.builder.calls}</td>
                  <td>{PLAN_COPY.builder.note}</td>
                </tr>
                <tr>
                  <td>Team</td>
                  <td>{PLAN_COPY.team.price}</td>
                  <td>{PLAN_COPY.team.calls}</td>
                  <td>{PLAN_COPY.team.note}</td>
                </tr>
                <tr>
                  <td>Enterprise</td>
                  <td>{PLAN_COPY.enterprise.price}</td>
                  <td>{PLAN_COPY.enterprise.calls}</td>
                  <td>{PLAN_COPY.enterprise.note}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="table-scroll" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th>Builder audit</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Verified, per entry</td>
                  <td>$149</td>
                </tr>
                <tr>
                  <td>Certified skill</td>
                  <td>$1,500</td>
                </tr>
                <tr>
                  <td>Certified agent</td>
                  <td>$3,500</td>
                </tr>
                <tr>
                  <td>Monitoring, per entry per month</td>
                  <td>$29</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Paid plans are coming soon. Write to <a href={catalog.owner.site}>{catalog.owner.name}</a> if you want one. Anonymous search keeps working without a card.
          </p>
        </section>
        <section id="install">
          <h2>Install</h2>
          <Snippet label="Cursor, in .cursor/mcp.json. Omit the header for anonymous access." text={CURSOR} />
          <Snippet label="Cursor with a key." text={CURSOR_KEY} />
          <Snippet label="Claude Code." text={CLAUDE_CODE} />
          <Snippet label="Claude Desktop, in claude_desktop_config.json." text={CLAUDE_DESKTOP} />
          <Snippet label="OpenAI Agents SDK tool wrapping Brain search." text={OPENAI_AGENTS} />
          <Snippet label="LangChain / LangGraph tool." text={LANGCHAIN} />
          <Snippet label="curl." text={CURL} />
        </section>
        <section id="sdks">
          <h2>Client SDKs</h2>
          <p>
            Unpublished typed clients ship in-repo: <code>packages/agentpedia-js</code> (TypeScript) and <code>packages/agentpedia-py</code> (Python). They wrap search, context, datasets, and usage.
          </p>
          <Snippet label="TypeScript." text={TS_SDK} />
          <Snippet label="Python." text={PY_SDK} />
        </section>
        <section id="verify">
          <h2>Verify a certificate</h2>
          <p>
            When <code>AGENTPEDIA_SIGNING_KEY</code> is set at build time, each certificate&apos;s canonical JSON is signed with Ed25519. The key is a base64 32-byte seed, or a PKCS#8 PEM. It is not in the repository. The public key and its key id are at{" "}
            <a href="/.well-known/agentpedia-signing-key.json">/.well-known/agentpedia-signing-key.json</a>. <code>get_skill</code> returns <code>signature</code> and <code>keyId</code>. Unsigned builds keep <code>signed: false</code>.
          </p>
          <Snippet label="Check one record. Exit 0 matches, exit 2 means unsigned, exit 1 means the signature does not." text={VERIFY} />
          <p>
            Generate a key on your machine with <code>python3 tools/signing_keygen.py</code>. It writes the private key to a file and does not print it. Commit <code>certs/public-key.json</code> only.
          </p>
        </section>
      </div>
    </ArticleFrame>
  );
}
