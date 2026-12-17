---
name: earnings-trade-analyzer
description: >-
  Scores one post-earnings name from five figures the user supplies: gap size,
  the 20-day return, the volume ratio, and the distances from the 200-day and
  50-day averages. Use when the user asks to grade an earnings reaction. It
  does not fetch a price and it does not place an order.
license: MIT
metadata:
  category: trading
  subshelf: research
  tags: earnings, trade, analyzer, trading
  added: "2026-12-14"
  featured: false
  source: import
  author: TraderMonty
  authorUrl: "https://github.com/tradermonty"
  authorKind: person
  curator: Brandon
  upstream: tradermonty/claude-trading-skills
  upstreamCommit: 314ee8b3d4a604d0440cb7c068f694ed18471706
  upstreamPath: skills/earnings-trade-analyzer/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 TraderMonty
---

# Earnings trade analyzer

Do this one job: a score for one earnings reaction from figures already in hand. Adapted from `tradermonty/claude-trading-skills` at commit `314ee8b3d4a6` (MIT). Copyright (c) 2026 TraderMonty

## Steps

1. Confirm the symbol and five figures the user wrote: absolute gap percent, 20-day return percent, volume ratio of the 20-day average to the 60-day average, percent distance from the 200-day average, and percent distance from the 50-day average. If any figure is missing, ask. Do not look up a quote.
2. Map each figure to a factor score with the published bands. Gap, absolute value: 100 at 10% or more, 85 at 7%, 70 at 5%, 55 at 3%, 35 at 1%, else 15. Twenty-day return: 100 at 15% or more, 85 at 10%, 70 at 5%, 50 at 0%, 30 at -5%, else 15. Volume ratio: 100 at 2.0 or more, 80 at 1.5, 60 at 1.2, 40 at 1.0, else 20. Distance from the 200-day average: 100 at 20% or more, 85 at 10%, 70 at 5%, 55 at 0%, 35 at -5%, else 15. Distance from the 50-day average: 100 at 10% or more, 80 at 5%, 60 at 0%, 35 at -5%, else 15.
3. Compute the composite as gap times 0.25, plus trend times 0.30, plus volume times 0.20, plus the 200-day score times 0.15, plus the 50-day score times 0.10. Show each term so the user can recompute it.
4. Label the composite A at 85 or above, B from 70 to 84, C from 55 to 69, and D below 55. The label is a band name. It is not an instruction to buy, sell, or size a position.
5. Validate that every input traces to the user, that a missing figure blocks the grade, and that no order is described as sent.

## Example

User: ACME. Gap 8%. Twenty-day return 6%. Volume ratio 1.6. They did not give either moving-average distance.

Agent: Gap maps to 85 and the return maps to 70. Volume maps to 80. The two average distances are unknown, so no composite and no letter are written. No price is fetched and no order is sent.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide. It does not place, modify, or close an order.
