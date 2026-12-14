---
name: pestle-analysis
description: >-
  Writes a PESTLE note on political, economic, social, technological, legal,
  and environmental factors from the market the user describes. Use when the
  user asks for a PESTLE or a macro-environment check. It does not invent a
  law, a rate, or a statistic.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: pestle, analysis, product
  added: "2026-12-11"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-product-strategy/skills/pestle-analysis/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# PESTLE analysis

Do this one job: a macro-environment note in six categories. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the product, the geography, and the question the user wants the note to answer. If the geography is missing, ask. Do not assume a country.
2. For political, economic, social, technological, legal, and environmental, list only factors the user stated. Mark an empty category unknown. Do not add a tax rate, a law, or a statistic from memory.
3. Mark impact and likelihood high, medium, or low only when the user gave a reason. Otherwise write unknown.
4. Name one response only where a stated factor and a stated constraint meet. Label opportunity, threat, or comply, and say which sentence it came from.
5. Validate that every factor quotes or paraphrases the user, and that an empty category stays unknown.

## Example

User: A clinic handoff card sold in one US state. They named a privacy statute they must follow and said hospital budgets are frozen this year. No other macro facts.

Agent: Legal lists that statute. Economic lists the frozen budgets. The other four categories stay unknown. No GDP figure is added.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
