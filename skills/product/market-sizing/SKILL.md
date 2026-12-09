---
name: market-sizing
description: >-
  Estimates TAM, SAM, and SOM from the market bounds and the figures the user
  supplies, with a top-down line and a bottom-up line. Use when the user asks
  for a market size, an addressable market, or a check before a pitch.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: market, sizing, product
  added: "2026-12-08"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-market-research/skills/market-sizing/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Market sizing

Do this one job: a market size from figures the user already has. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the product, the buyer, the geography, and which totals the user already has. Ask for a missing bound instead of inventing it.
2. State the market in one sentence: the problem, the buyer, and the geography.
3. Write a top-down line only from a total the user supplied, and show the slice that remains after each cut they named.
4. Write a bottom-up line from customers, price, and frequency the user supplied. If one of those is missing, label that line unknown.
5. Separate TAM, SAM, and SOM. Leave SOM unknown unless the user gave a share or a capacity.
6. Validate that every number traces to the user. Leave a growth rate blank when the user did not give one.

## Example

User: US clinics, 40,000 of them, we charge $1,200 a year. Industry reports say the clinical-software market is $4 billion. We can serve clinics that already use an EHR, and the user says that is half.

Agent: TAM is the $4 billion the user cited. SAM is half of that, $2 billion, because they said half the clinics are in reach. Bottom-up is 40,000 times $1,200, which is $48 million, labeled as the clinic count they gave rather than a share of the $4 billion. SOM stays unknown.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
