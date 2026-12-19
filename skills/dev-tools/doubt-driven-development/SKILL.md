---
name: doubt-driven-development
description: >-
  Lists the claims in one decision the user wrote and the evidence that would
  disprove each claim. Use when the user asks to stress-test a decision before
  it stands. It does not change the code and it does not call another model.
license: MIT
metadata:
  category: dev-tools
  subshelf: review
  tags: doubt, driven, development, dev
  added: "2026-12-17"
  featured: false
  source: import
  author: Addy Osmani
  authorUrl: "https://github.com/addyosmani"
  authorKind: person
  curator: Brandon
  upstream: addyosmani/agent-skills
  upstreamCommit: 57d90c8b288b6d87787e6451f24af6e095ef4488
  upstreamPath: skills/doubt-driven-development/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Addy Osmani
---

# Doubt driven development

Take one decision and write what would show it is wrong. Do not approve it and do not implement it.

Adapted from `addyosmani/agent-skills` at commit `57d90c8b288b` (MIT). Copyright (c) 2025 Addy Osmani.

## Steps

1. Copy the decision in the user's words, in one or two sentences. If several decisions are present, ask which one. Do not merge them.
2. List each claim the decision depends on. A claim they did not state is left out.
3. For each claim, name one observation that would disprove it. The observation must be something they could check in the code or the data they already pointed at.
4. If they did not point at code or data, say the disproof is unknown and do not invent a file or a metric.
5. Validate that every claim appears in the decision they wrote, and that the note does not say the decision is safe.

## Example

User: Decision: cache the invoice total for one hour. Claim: totals do not change within that hour. No file was named.

Agent: Claim copied. A disproof would be one invoice whose total changed inside that hour. The place to look is unknown because no file was named. The note does not call the cache safe. No code is edited.

## Boundaries

Do not change the code, run another model, or install a tool. Show the disproof list and wait.
