/** Rough token estimate for context budgeting (words ≈ tokens for this corpus). */
export function estimateTokens(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, words);
}

export type BrainChunk = {
  heading: string;
  kind: string;
  text: string;
};

/** Split SKILL.md / AGENT.md into retrieval chunks. Mirrors tools/brain_chunk.mjs. */
export function chunkMarkdown(markdown: string): BrainChunk[] {
  const text = markdown.replace(/\r\n/g, "\n").trim();
  if (!text) return [];

  let body = text;
  if (body.startsWith("---")) {
    const end = body.indexOf("\n---", 3);
    if (end !== -1) body = body.slice(end + 4).trim();
  }

  const sections = splitSections(body);
  const chunks: BrainChunk[] = [];

  for (const section of sections) {
    const heading = section.heading || "overview";
    const kind = classifyHeading(heading);
    const content = section.body.trim();
    if (!content) continue;

    if (kind === "steps") {
      const steps = splitSteps(content);
      if (steps.length > 1) {
        for (const step of steps) {
          chunks.push({ heading: `${heading} / ${step.label}`, kind: "step", text: step.text });
        }
        continue;
      }
    }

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

function splitSections(body: string) {
  const lines = body.split("\n");
  const sections: { heading: string; body: string }[] = [];
  let heading = "overview";
  let buf: string[] = [];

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

function classifyHeading(heading: string) {
  const lower = heading.toLowerCase();
  if (lower === "overview") return "overview";
  if (/\bsteps?\b/.test(lower)) return "steps";
  if (/\bexample/.test(lower)) return "example";
  if (/\bboundar/.test(lower) || /\bsafety\b/.test(lower)) return "boundaries";
  if (/\bwhen to use\b/.test(lower)) return "when_to_use";
  return "section";
}

function splitSteps(content: string) {
  const parts = content
    .split(/(?=^\d+\.\s+)/m)
    .map((part) => part.trim())
    .filter(Boolean);
  return parts.map((part, index) => {
    const match = /^(\d+)\.\s+([\s\S]+)$/.exec(part);
    if (!match) return { label: `part ${index + 1}`, text: part };
    return { label: `step ${match[1]}`, text: part };
  });
}

function windowText(text: string, size: number, overlap: number) {
  if (text.length <= size) return [text];
  const out: string[] = [];
  let start = 0;
  while (start < text.length) {
    const end = Math.min(text.length, start + size);
    out.push(text.slice(start, end).trim());
    if (end >= text.length) break;
    start = Math.max(end - overlap, start + 1);
  }
  return out.filter(Boolean);
}
