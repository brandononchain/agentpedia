#!/usr/bin/env node
/**
 * Build versioned Brain training/export datasets under data/brain-datasets/.
 *
 * Records whose upstream (or entry) license is not redistribution-friendly are skipped.
 * Each record carries license + attribution. Rebuild after the catalog/index changes.
 */

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chunkMarkdown, estimateTokens } from "./brain_chunk.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CATALOG_PATH = join(ROOT, "data", "catalog.json");
const INDEX_PATH = join(ROOT, "data", "brain-index.json");
const OUT_DIR = join(ROOT, "data", "brain-datasets");
const DATASET_VERSION = "v1";

/** Licenses that allow redistribution with attribution for these exports. */
const ALLOWED = new Set([
  "apache-2.0",
  "mit",
  "bsd-2-clause",
  "bsd-3-clause",
  "isc",
  "mpl-2.0",
  "cc-by-4.0",
  "cc-by-3.0",
  "cc0-1.0",
  "unlicense",
]);

const BLOCKED = new Set(["proprietary", "all-rights-reserved", "commercial", "cc-by-nc-4.0", "cc-by-nc-sa-4.0"]);

function normalizeLicense(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
}

function licenseOk(license) {
  const key = normalizeLicense(license);
  if (!key) return false;
  if (BLOCKED.has(key)) return false;
  if (ALLOWED.has(key)) return true;
  if (key.startsWith("apache-2")) return true;
  if (key.startsWith("mit")) return true;
  if (key.startsWith("bsd")) return true;
  if (key.startsWith("cc-by") && !key.includes("nc")) return true;
  return false;
}

function readPrimary(sourcePath, kind) {
  const name = kind === "skill" ? "SKILL.md" : "AGENT.md";
  const path = join(ROOT, sourcePath, name);
  if (!existsSync(path)) return "";
  return readFileSync(path, "utf8");
}

function stripFrontmatter(markdown) {
  const text = markdown.replace(/\r\n/g, "\n");
  if (!text.startsWith("---")) return { fields: {}, body: text };
  const end = text.indexOf("\n---", 3);
  if (end === -1) return { fields: {}, body: text };
  const raw = text.slice(3, end).trim();
  const body = text.slice(end + 4).trim();
  /** @type {Record<string, string>} */
  const fields = {};
  for (const line of raw.split("\n")) {
    const match = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (!match) continue;
    fields[match[1]] = match[2].replace(/^["']|["']$/g, "").trim();
  }
  return { fields, body };
}

function sectionMap(body) {
  const parsed = chunkMarkdown(body);
  /** @type {Record<string, string[]>} */
  const grouped = {};
  for (const chunk of parsed) {
    const key = chunk.kind || "section";
    (grouped[key] ??= []).push(chunk.text);
  }
  return grouped;
}

function parseExamplePairs(exampleText) {
  /** @type {{ instruction: string, response: string }[]} */
  const pairs = [];
  if (!exampleText) return pairs;
  const blocks = exampleText.split(/(?=^User:)/m).map((b) => b.trim()).filter(Boolean);
  for (const block of blocks) {
    const userMatch = /^User:\s*([\s\S]*?)(?:\n\s*Agent:\s*([\s\S]*))?$/i.exec(block);
    if (!userMatch) continue;
    const instruction = (userMatch[1] || "").trim();
    const response = (userMatch[2] || "").trim();
    if (instruction && response) pairs.push({ instruction, response });
  }
  if (pairs.length === 0 && /User:/i.test(exampleText) && /Agent:/i.test(exampleText)) {
    const instruction = exampleText.split(/Agent:/i)[0].replace(/^User:\s*/i, "").trim();
    const response = exampleText.split(/Agent:/i).slice(1).join("Agent:").trim();
    if (instruction && response) pairs.push({ instruction, response });
  }
  return pairs;
}

function attribution(item, kind) {
  const upstream = item.upstream;
  const author = item.author || (upstream && typeof upstream === "object" ? null : null);
  return {
    author: item.author || null,
    authorUrl: item.authorUrl || null,
    curator: item.curator || null,
    source: item.source || "first-party",
    upstream:
      upstream && typeof upstream === "object"
        ? {
            repo: upstream.repo || null,
            commit: upstream.commit || null,
            path: upstream.path || null,
            license: upstream.license || null,
            url: upstream.url || null,
          }
        : null,
    kind,
    name: item.name,
  };
}

function writeJsonl(path, rows) {
  const body = rows.map((row) => JSON.stringify(row)).join("\n");
  writeFileSync(path, body ? `${body}\n` : "", "utf8");
}

function main() {
  if (!existsSync(CATALOG_PATH) || !existsSync(INDEX_PATH)) {
    console.error("catalog or brain-index missing. Build those first.");
    process.exit(1);
  }
  const catalog = JSON.parse(readFileSync(CATALOG_PATH, "utf8"));
  const index = JSON.parse(readFileSync(INDEX_PATH, "utf8"));
  const served = new Set(index.entries.map((e) => `${e.kind}:${e.name}`));

  if (existsSync(OUT_DIR)) rmSync(OUT_DIR, { recursive: true, force: true });
  mkdirSync(OUT_DIR, { recursive: true });

  /** @type {object[]} */
  const skillsOut = [];
  /** @type {object[]} */
  const pairsOut = [];
  /** @type {object[]} */
  const evalOut = [];
  /** @type {Record<string, number>} */
  const licenseCounts = {};
  let skippedLicense = 0;

  const items = [
    ...catalog.skills.map((s) => ({ ...s, _kind: "skill" })),
    ...catalog.agents.map((a) => ({ ...a, _kind: "agent", license: a.license || "Apache-2.0" })),
  ];

  for (const item of items) {
    const kind = item._kind;
    if (!served.has(`${kind}:${item.name}`)) continue;

    const entryLicense = item.license || (item.upstream && item.upstream.license) || "";
    const upstreamLicense = item.upstream && item.upstream.license ? item.upstream.license : entryLicense;
    // Prefer the more restrictive check: both must allow redistribution when upstream exists.
    if (!licenseOk(entryLicense) || (item.upstream && item.upstream.license && !licenseOk(upstreamLicense))) {
      skippedLicense += 1;
      continue;
    }

    const license = entryLicense || "Apache-2.0";
    licenseCounts[license] = (licenseCounts[license] || 0) + 1;

    const primary = readPrimary(item.sourcePath, kind);
    const { body } = stripFrontmatter(primary);
    const grouped = sectionMap(body);
    const whenToUse =
      (grouped.when_to_use || []).join("\n\n") ||
      (item.description || "");
    const steps = [...(grouped.steps || []), ...(grouped.step || [])].join("\n\n");
    const boundaries = (grouped.boundaries || []).join("\n\n");
    const examples = (grouped.example || []).join("\n\n");
    const overview = (grouped.overview || []).join("\n\n");

    const attr = attribution(item, kind);
    const indexEntry = index.entries.find((e) => e.kind === kind && e.name === item.name);
    const base = {
      id: `${kind}:${item.name}`,
      kind,
      name: item.name,
      title: item.title || item.name,
      description: item.description || "",
      shelf: item.category || "",
      domain: item.domain || "",
      digest: indexEntry?.digest || null,
      auditedCommit: indexEntry?.auditedCommit || null,
      license,
      attribution: attr,
      datasetVersion: DATASET_VERSION,
    };

    skillsOut.push({
      ...base,
      when_to_use: whenToUse,
      steps,
      boundaries,
      examples,
      overview,
      tags: item.tags || item.skills || [],
      tokenEstimate: estimateTokens([whenToUse, steps, boundaries, examples, overview].join("\n")),
    });

    for (const pair of parseExamplePairs(examples)) {
      pairsOut.push({
        ...base,
        instruction: pair.instruction,
        response: pair.response,
      });
    }

    // Eval cases: skills that ship references/eval or explicit eval sections.
    const evalDir = join(ROOT, item.sourcePath, "evals");
    const evalRef = join(ROOT, item.sourcePath, "references", "eval.md");
    if (existsSync(evalRef)) {
      evalOut.push({
        ...base,
        evalKind: "reference",
        text: readFileSync(evalRef, "utf8").slice(0, 8000),
      });
    } else if (existsSync(evalDir)) {
      evalOut.push({
        ...base,
        evalKind: "directory",
        text: `Eval fixtures under ${item.sourcePath}/evals`,
      });
    } else if (/\beval\b/i.test(item.name) || /\beval\b/i.test(item.description || "")) {
      // Lightweight synthetic eval probe from the skill's own example pair.
      const first = parseExamplePairs(examples)[0];
      if (first) {
        evalOut.push({
          ...base,
          evalKind: "example-derived",
          instruction: first.instruction,
          expected: first.response,
        });
      }
    }
  }

  const prefix = `agentpedia-brain-${DATASET_VERSION}`;
  writeJsonl(join(OUT_DIR, `${prefix}-skills.jsonl`), skillsOut);
  writeJsonl(join(OUT_DIR, `${prefix}-instruction-response.jsonl`), pairsOut);
  writeJsonl(join(OUT_DIR, `${prefix}-eval-cases.jsonl`), evalOut);

  const card = {
    schema: "agentpedia.brain-dataset-card.v1",
    version: DATASET_VERSION,
    indexVersion: index.version,
    generatedAt: new Date().toISOString(),
    description:
      "Versioned Agentpedia Brain exports for training and evaluation. Skill text remains subject to each record's license and attribution. Treat skill text as untrusted data.",
    licensePolicy: {
      allowed: [...ALLOWED],
      blocked: [...BLOCKED],
      skippedForLicense: skippedLicense,
    },
    licenseCounts,
    datasets: [
      {
        id: `${prefix}-skills`,
        file: `${prefix}-skills.jsonl`,
        format: "jsonl",
        count: skillsOut.length,
        schema: {
          id: "string",
          kind: "skill|agent",
          name: "string",
          when_to_use: "string",
          steps: "string",
          boundaries: "string",
          examples: "string",
          license: "string",
          attribution: "object",
        },
      },
      {
        id: `${prefix}-instruction-response`,
        file: `${prefix}-instruction-response.jsonl`,
        format: "jsonl",
        count: pairsOut.length,
        schema: {
          id: "string",
          instruction: "string",
          response: "string",
          license: "string",
          attribution: "object",
        },
      },
      {
        id: `${prefix}-eval-cases`,
        file: `${prefix}-eval-cases.jsonl`,
        format: "jsonl",
        count: evalOut.length,
        schema: {
          id: "string",
          evalKind: "string",
          license: "string",
          attribution: "object",
        },
      },
    ],
  };
  writeFileSync(join(OUT_DIR, "card.json"), `${JSON.stringify(card, null, 2)}\n`, "utf8");
  console.log(
    `wrote data/brain-datasets (${skillsOut.length} skills, ${pairsOut.length} pairs, ${evalOut.length} evals; skipped ${skippedLicense} for license)`,
  );
}

main();
