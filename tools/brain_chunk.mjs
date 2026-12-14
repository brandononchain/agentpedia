/**
 * Split a SKILL.md / AGENT.md body into retrieval chunks (chapters/sections/steps).
 * Shared by the embedding builder and dataset export.
 */

/**
 * @param {string} markdown
 * @returns {{ heading: string, kind: string, text: string }[]}
 */
export function chunkMarkdown(markdown) {
  const text = markdown.replace(/\r\n/g, "\n").trim();
  if (!text) return [];

  // Drop YAML frontmatter for chunking.
  let body = text;
  if (body.startsWith("---")) {
    const end = body.indexOf("\n---", 3);
    if (end !== -1) body = body.slice(end + 4).trim();
  }

  const sections = splitSections(body);
  /** @type {{ heading: string, kind: string, text: string }[]} */
  const chunks = [];

  for (const section of sections) {
    const heading = section.heading || "overview";
    const kind = classifyHeading(heading);
    const content = section.body.trim();
    if (!content) continue;

    if (kind === "steps") {
      const steps = splitSteps(content);
      if (steps.length > 1) {
        for (const step of steps) {
          chunks.push({
            heading: `${heading} / ${step.label}`,
            kind: "step",
            text: step.text,
          });
        }
        continue;
      }
    }

    // Cap oversized sections into ~800-char windows with overlap.
    if (content.length > 1200) {
      const windows = windowText(content, 800, 120);
      windows.forEach((window, index) => {
        chunks.push({
          heading: windows.length > 1 ? `${heading} (${index + 1})` : heading,
          kind,
          text: window,
        });
      });
    } else {
      chunks.push({ heading, kind, text: content });
    }
  }

  return chunks;
}

/**
 * @param {string} body
 */
function splitSections(body) {
  const lines = body.split("\n");
  /** @type {{ heading: string, body: string }[]} */
  const sections = [];
  let heading = "overview";
  /** @type {string[]} */
  let buf = [];

  const flush = () => {
    const text = buf.join("\n").trim();
    if (text || sections.length === 0) sections.push({ heading, body: text });
    buf = [];
  };

  for (const line of lines) {
    const match = /^(#{1,3})\s+(.+)$/.exec(line);
    if (match && match[1].length <= 2) {
      flush();
      heading = match[2].trim();
      continue;
    }
    buf.push(line);
  }
  flush();
  return sections.filter((section) => section.body.trim().length > 0 || section.heading === "overview");
}

/**
 * @param {string} heading
 */
function classifyHeading(heading) {
  const lower = heading.toLowerCase();
  if (lower === "overview" || lower.startsWith("#")) return "overview";
  if (/\bsteps?\b/.test(lower)) return "steps";
  if (/\bexample/.test(lower)) return "example";
  if (/\bboundar/.test(lower) || /\bsafety\b/.test(lower)) return "boundaries";
  if (/\bwhen to use\b/.test(lower)) return "when_to_use";
  return "section";
}

/**
 * @param {string} content
 */
function splitSteps(content) {
  const parts = content.split(/(?=^\d+\.\s+)/m).map((part) => part.trim()).filter(Boolean);
  return parts.map((part, index) => {
    const match = /^(\d+)\.\s+([\s\S]+)$/.exec(part);
    if (!match) return { label: `part ${index + 1}`, text: part };
    return { label: `step ${match[1]}`, text: part };
  });
}

/**
 * @param {string} text
 * @param {number} size
 * @param {number} overlap
 */
function windowText(text, size, overlap) {
  if (text.length <= size) return [text];
  /** @type {string[]} */
  const out = [];
  let start = 0;
  while (start < text.length) {
    const end = Math.min(text.length, start + size);
    out.push(text.slice(start, end).trim());
    if (end >= text.length) break;
    start = Math.max(end - overlap, start + 1);
  }
  return out.filter(Boolean);
}

/**
 * Rough token estimate for context budgeting (words ≈ tokens for this corpus).
 * @param {string} text
 */
export function estimateTokens(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, words);
}
