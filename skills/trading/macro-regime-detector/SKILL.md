---
name: macro-regime-detector
description: >-
  Classifies a macro regime from the cross-asset series the user already
  pasted. Use when the user wants a regime brief from those figures. It does
  not place an order and it does not fetch prices.
license: MIT
metadata:
  category: trading
  subshelf: research
  tags: macro, regime, detector, trading
  added: "2026-12-01"
  featured: false
  source: import
  author: TraderMonty
  authorUrl: "https://github.com/tradermonty"
  authorKind: person
  curator: Brandon
  upstream: tradermonty/claude-trading-skills
  upstreamCommit: 59c40f057eb2f65f71ff793ba307612e80db10a8
  upstreamPath: skills/macro-regime-detector/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 TraderMonty
---

# Macro regime detector

Do this one job: a macro regime brief. Adapted from `tradermonty/claude-trading-skills` at commit `59c40f057eb2` (MIT). Copyright (c) 2026 TraderMonty

## Steps

1. Confirm which series the user pasted, and the dates. A series may be concentration, the yield curve, credit, size, equities versus bonds, or sector rotation. Ask for a missing series instead of fetching one.
2. For each series that is present, state the direction those numbers already show. Leave a series blank when it was not pasted.
3. Name one regime only when at least two pasted series point the same way. Use a label the user used, or concentration, broadening, contraction, or inflationary when the figures support that word. Otherwise write "regime not determined".
4. Do not invent a price, a ratio, or a date. Do not recommend a trade and do not place an order.
5. Validate the draft against that list: every figure traces to the paste, and a missing series stays blank.

## Example

User: From January to June the equal-weight index rose 8 and the cap-weight index rose 2. The yield curve figure is not in this note. I want a regime label, not a trade.

Agent: Concentration series, as pasted: equal-weight up 8, cap-weight up 2, January to June, which points to broadening. Yield curve: not pasted. Only one series is present, so the regime is not determined. No price is added and no order is placed.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide. Do not place an order.
