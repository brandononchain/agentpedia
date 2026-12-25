---
name: market-research-reports
description: >-
  Drafts a market research report from sources and figures the user supplies,
  with facts, estimates, and gaps kept separate. Use when the user asks for a
  market brief, a competitive landscape from notes they have, or a check that a
  sizing claim traces to a source.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: market, research, reports, product
  added: "2026-12-25"
  featured: false
  source: import
  author: K-Dense Inc.
  authorUrl: "https://github.com/K-Dense-AI"
  authorKind: organization
  curator: Brandon
  upstream: K-Dense-AI/scientific-agent-skills
  upstreamCommit: e4e38c16181e688f379e7fbe287a9fae882b447d
  upstreamPath: skills/market-research-reports/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 K-Dense Inc.
---

# Market research reports

Do this one job: a market research report from sources the user supplied. Adapted from `K-Dense-AI/scientific-agent-skills` at commit `e4e38c16181e` (MIT). Copyright (c) 2025 K-Dense Inc.

This skill writes the report. TAM, SAM, and SOM arithmetic belongs to a sizing request only when the user supplied the figures.

## Steps

1. Confirm the decision, the market definition, and the sources or notes the user supplied. If the definition or the source list is missing, ask. Do not invent a citation, a share, or a paid-market figure.
2. Restate product, buyer, geography, and period in the user's words. Mark an adjacent exclusion unknown unless they named it.
3. List each factual or quantitative claim with the source they attached. Separate fact, estimate, calculation, and opinion.
4. Note source conflicts instead of averaging them. Leave a forecast blank unless the user supplied the assumption and the figure.
5. Write a short report: definition, evidence, conflicts, and gaps. Do not imply affiliation with a consulting or analyst brand.
6. Validate that every claim traces to a supplied source, and that no invented share, quote, or TAM appears.

## Example

User: Decision: whether to brief a clinic-software idea. Sources: a public clinic count of 40,000 from a statistics page they pasted, and a competitor homepage that names scheduling. No price. No TAM.

Agent: The report restates the 40,000 clinic count and the scheduling claim from the homepage. Price, TAM, and share stay unknown. No extra competitor is added.

## Boundaries

Do not publish the report, send it, or fetch a paid database. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide. It is not investment, legal, or tax advice.
