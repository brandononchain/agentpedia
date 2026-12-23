---
name: offer-comparison-analyzer
description: >-
  Compares job offers side by side from pay, equity, and terms the user already
  wrote down. Use when the user asks to compare offers or total compensation
  and does not want a missing figure invented.
license: MIT
metadata:
  category: people
  subshelf: roles
  tags: offer, comparison, people
  added: "2026-12-23"
  featured: false
  source: import
  author: Resume Skills
  authorUrl: "https://github.com/Paramchoudhary"
  authorKind: person
  curator: Brandon
  upstream: Paramchoudhary/ResumeSkills
  upstreamCommit: 74ae19e7c62b0516d1c298328e5544976c12da5d
  upstreamPath: .agents/skills/offer-comparison-analyzer/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Resume Skills
---

# Offer comparison analyzer

Do this one job: a side-by-side comparison of offers from figures the user supplied. Adapted from `Paramchoudhary/ResumeSkills` at commit `74ae19e7c62b` (MIT). Copyright (c) 2026 Resume Skills.

## Steps

1. Confirm each offer label and every figure the user wrote: base, bonus, equity, start date, location, and other terms. If fewer than two offers are present, ask. Do not look up a salary band or a stock price.
2. Build one row per offer. Copy only the figures supplied. Leave a blank cell when a term was not stated.
3. Compute a total only from numbers the user gave. If equity needs a share price the user did not supply, leave equity value unknown and say why.
4. List non-pay terms the user named, such as remote days or start date. Do not add a benefit, a tax estimate, or a cost-of-living adjustment.
5. Do not recommend accepting an offer. Note the tradeoffs the numbers show, and mark any decision as the user's.
6. Validate that every number in the table matches a figure the user wrote.

## Example

User: Offer A: base 120000, bonus 10000, no equity. Offer B: base 110000, RSUs 400 shares, no share price, bonus unknown.

Agent: The table shows those figures. Offer B equity value stays unknown because no share price was given. Offer B bonus stays blank. No recommendation to accept either offer.

## Boundaries

Do not send the comparison, publish it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent pay, equity prices, or a hiring decision. It is not legal or tax advice.
