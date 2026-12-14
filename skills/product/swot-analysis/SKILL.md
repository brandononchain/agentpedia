---
name: swot-analysis
description: >-
  Sorts strengths, weaknesses, opportunities, and threats from facts the user
  supplies, then names a move only where two of those facts meet. Use when the
  user asks for a SWOT. It does not invent a market size.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: swot, analysis, product
  added: "2026-12-11"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-product-strategy/skills/swot-analysis/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# SWOT analysis

Do this one job: a four-box note from facts already in hand. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the product and the comparison the user wants (a rival they named, or their own last quarter). If neither is stated, ask. Do not pick a rival.
2. Put each supplied fact in one box: strength or weakness for something inside the company, opportunity or threat for something outside it. A fact that could sit in two boxes is listed once, in the box the user chose, or marked ambiguous.
3. Leave a box empty rather than filling it. Do not add a market size, a win rate, or a competitor the user did not name.
4. Name one move only when a strength meets an opportunity, or a weakness meets a threat, and both lines are already on the page. Otherwise say no cross is supported.
5. Validate that every line traces to the user, and that an empty box stays empty.

## Example

User: Strength is a nurse on the team. Threat is a frozen hospital budget. They gave no weakness and no opportunity.

Agent: Strength and threat each have one line. Weakness and opportunity stay empty. No cross is written, because an opportunity was not supplied.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
