---
name: scientific-writing
description: >-
  Drafts one manuscript section from evidence notes the user supplies, with
  each claim tied to an evidence id. Use when the user asks to write or revise
  a results, methods, or discussion paragraph. It does not invent a citation
  or submit the paper.
license: MIT
metadata:
  category: education
  subshelf: lessons
  tags: scientific, writing, education
  added: "2026-12-09"
  featured: false
  source: import
  author: K-Dense Inc.
  authorUrl: "https://github.com/K-Dense-AI"
  authorKind: organization
  curator: Brandon
  upstream: K-Dense-AI/scientific-agent-skills
  upstreamCommit: 06ce43d059369d7e1d7c3dad9f9df57c120f9368
  upstreamPath: skills/scientific-writing/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 K-Dense Inc.
---

# Scientific writing

Do this one job: one manuscript section from evidence the user already labeled. Adapted from `K-Dense-AI/scientific-agent-skills` at commit `06ce43d05936` (MIT). Copyright (c) 2025 K-Dense Inc.

## Steps

1. Confirm the section (methods, results, or discussion), the venue if the user named one, and the evidence notes. Each note needs an id the user assigned. Ask for a missing id instead of inventing a source.
2. Draft sentences that map to those ids. A number, sample size, unit, or citation appears only when that note states it.
3. Leave DOI, PMID, p-value, authorship, funding, and ethics statements unknown when the notes do not contain them. Do not complete a reference from memory.
4. Keep association and causation in the user's words. Do not upgrade a note that says "associated" into a note that says "caused".
5. Label the draft as not ready to submit. Do not upload it and do not add the model as an author.
6. Validate the draft: every factual sentence cites an evidence id from the user, and every gap stays labeled unknown.

## Example

User: Results paragraph. Evidence E1 says n=40 and a mean drop of 1.2 points. No p-value, no DOI, and no author list. Do not submit.

Agent: One sentence that reports the 1.2 point drop and n=40, tagged E1. The p-value, DOI, and author list stay unknown. The draft is marked not ready to submit.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent data, citations, or methods. It is not medical advice and it does not write a protocol for making a substance.
