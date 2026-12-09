---
name: prioritize-assumptions
description: >-
  Ranks assumptions the user listed by the impact and the risk they stated.
  Use when the user asks which assumption to test first. It does not invent an
  impact score or a success metric.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: prioritize, assumptions, product
  added: "2026-12-04"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-product-discovery/skills/prioritize-assumptions/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Prioritize assumptions

Do this one job: a ranked assumption list. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the assumption list. An item with no impact note and no confidence note from the user stays unranked.
2. Score impact and risk only from figures the user gave. Do not invent a customer count or an effort number.
3. Place each scored assumption: low impact and low risk is defer, high impact and low risk is proceed, low impact and high risk is reject, high impact and high risk is test.
4. For a test cell, name an experiment only when the user named the behavior to measure and the threshold. Otherwise say the experiment is not specified.
5. Validate the draft against that list: every score traces to the user, unranked items stay unranked, and no experiment invents a metric.

## Example

User: Assumption A: people will paste a spec. Impact high, confidence low, effort an afternoon. Assumption B: they will pay 20 dollars. No impact given.

Agent: A is high impact and low confidence, so it is a test. No success metric was named, so the experiment is not specified. B stays unranked.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent an assumption, a score, or a metric the user did not provide.
