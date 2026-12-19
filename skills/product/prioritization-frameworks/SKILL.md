---
name: prioritization-frameworks
description: >-
  Applies the one formula the user names, Opportunity Score, ICE, or RICE, to
  items whose inputs they already filled in. Use when the user asks to score a
  list with one of those formulas. A missing input stays blank.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: prioritization, frameworks, product
  added: "2026-12-17"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-execution/skills/prioritization-frameworks/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Prioritization frameworks

Score the items with the one formula the user named. Do not choose a different formula and do not fill a blank input.

Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn.

## Steps

1. Confirm the formula: Opportunity Score, ICE, or RICE. If they did not name one, ask. Do not apply all three.
2. Copy each item and only the inputs they wrote. Opportunity Score needs importance and satisfaction. ICE needs impact, confidence, and ease. RICE needs reach, impact, confidence, and effort.
3. Compute a score only when every input for that formula is present. Opportunity Score is importance times (1 minus satisfaction). ICE is impact times confidence times ease. RICE is (reach times impact times confidence) divided by effort.
4. Leave the score blank when an input is missing. Do not substitute a midpoint, a zero, or a guess. Do not add an item.
5. Validate the arithmetic on one complete row by recomputing it from the inputs. Show the formula beside the number.

## Example

User: Use Opportunity Score. Item A importance 0.9, satisfaction 0.2. Item B importance 0.4, satisfaction not given.

Agent: A is 0.9 times (1 minus 0.2), which is 0.72. B stays blank. ICE and RICE are not computed. Recomputing A from 0.9 and 0.2 gives 0.72 again.

## Boundaries

Do not publish a ranked roadmap. Show the scores and wait. Do not invent a customer count or an effort estimate.
