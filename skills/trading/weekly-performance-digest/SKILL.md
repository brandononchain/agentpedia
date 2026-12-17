---
name: weekly-performance-digest
description: >-
  Computes win rate, expectancy, and profit factor for one week from closed
  trades the user pastes. Use when the user asks for a weekly performance
  digest of trades already closed.
license: MIT
metadata:
  category: trading
  subshelf: journaling
  tags: weekly, performance, digest, trading
  added: "2026-12-15"
  featured: false
  source: import
  author: TraderMonty
  authorUrl: "https://github.com/tradermonty"
  authorKind: person
  curator: Brandon
  upstream: tradermonty/claude-trading-skills
  upstreamCommit: d042cecdc463297e123d4978d4ad9a071c7ede4d
  upstreamPath: skills/weekly-performance-digest/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 TraderMonty
---

# Weekly performance digest

Do this one job: a weekly digest of closed trades. Adapted from `tradermonty/claude-trading-skills` at commit `d042cecdc463` (MIT). Copyright (c) 2026 TraderMonty.

## Steps

1. Confirm the week and the closed trades. Each trade needs a result the user already wrote (profit or loss). Drop a row that has no result and list it as excluded. Do not fetch a price or a broker report.
2. Count winners (result greater than zero), losers (result less than zero), and breakeven. Win rate is winners divided by the count of included trades.
3. Expectancy is the sum of results divided by that count. Profit factor is the sum of winning results divided by the absolute sum of losing results. If there are no losers, profit factor is unknown.
4. If the user also pasted an entry, a stop, and a size for a trade, and the cash risk is positive, compute that trade's R as result divided by cash risk. Otherwise leave R unknown for that trade. Do not average R across trades that lack it.
5. Validate by adding the results again and checking the sum. Show the inputs, the three headline figures, and the excluded rows. Do not recommend a trade.

## Example

User: Week of Dec 8. Closed results: +100, -40, +20. No stops pasted.

Agent: Included 3. Winners 2, losers 1. Win rate 2/3. Sum +80. Expectancy 80/3. Profit factor 120/40 = 3. R unknown on every row. No order.

## Boundaries

Do not place an order, size a new position, or invent a fill. Partial rows stay excluded. This digest describes the pasted week and nothing after it.
