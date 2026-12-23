---
name: competitor-analysis
description: >-
  Writes a competitive brief from competitor notes the user already has:
  positioning, strengths, weaknesses, and gaps. Use when the user asks for a
  competitor analysis or a landscape brief and does not want new web research.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: competitor, analysis, product
  added: "2026-12-23"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-market-research/skills/competitor-analysis/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Competitor analysis

Do this one job: a competitive brief from notes the user supplied. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn.

## Steps

1. Confirm the product, the market the user named, and the competitor notes in hand. If the notes are missing, ask. Do not search the web or add a competitor the notes do not name.
2. List each named competitor once. Copy positioning, features, and prices only when a note states them. Leave a missing price unknown.
3. For each competitor, write strengths and weaknesses that the notes support. Do not invent a market share or a customer quote.
4. Map overlaps and gaps against the user's product only where the notes compare them. A gap the notes do not mention stays unknown.
5. End with differentiation options that follow from those gaps. Do not pick a strategy the user did not ask to choose.
6. Validate that every competitor, price, and claim traces to the notes.

## Example

User: Product: invoice inbox. Notes: Northwind exports CSV only. Contoso has same-day receipts. No prices. No other competitors.

Agent: Two competitors. Northwind: CSV export. Contoso: same-day receipts. Prices unknown. No third competitor is added. Differentiation stays tied to those two notes.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent competitors, prices, or files the user did not provide.
