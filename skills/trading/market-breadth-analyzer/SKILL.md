---
name: market-breadth-analyzer
description: >-
  Writes a market-breadth note from figures the user already has. Use when the
  user asks whether a move is broad, wants the supplied component scores
  combined, or wants gaps in a breadth snapshot labeled. It does not place an
  order and it does not invent a price.
license: MIT
metadata:
  category: trading
  subshelf: research
  tags: breadth, market, trading
  added: "2026-12-07"
  featured: false
  source: import
  author: TraderMonty
  authorUrl: "https://github.com/tradermonty"
  authorKind: person
  curator: Brandon
  upstream: tradermonty/claude-trading-skills
  upstreamCommit: 4f936fa958bbb1ee30c94dca1e70c9f40744db8b
  upstreamPath: skills/market-breadth-analyzer/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 TraderMonty
---

# Market breadth analyzer

Do this one job: a breadth note from figures already in hand. Adapted from `tradermonty/claude-trading-skills` at commit `4f936fa958bb` (MIT). Copyright (c) 2026 TraderMonty

## Steps

1. Confirm the as-of date and which figures the user supplied. The six components are breadth level and trend, the short average versus the long average, peak or trough position, a bearish-signal flag, a historical percentile, and price versus breadth. Ask for a missing date. Leave a missing figure unknown.
2. Repeat each supplied figure in the user's units. Do not fetch a feed and do not fill a blank with a price.
3. If the user already supplied component scores, combine only those scores. Weights when all six are present: 25, 20, 20, 15, 10, and 10 in the order above. If a score is missing, drop that weight and say the composite is partial. Do not invent a score from a raw series.
4. Name the strongest and weakest supplied component. Do not recommend an allocation and do not send an order.
5. Validate the note: every figure traces to the user, the as-of date is the one supplied, and missing components stay unknown.

## Example

User: As of 2026-12-04 the six scores are 70, 60, 50, 40, 80, and unknown. No prices attached.

Agent: The partial composite uses the five scores and drops the last 10 weight. Strongest supplied score is 80, weakest is 40. The price-versus-breadth component stays unknown. No order is suggested.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent prices, scores, or files the user did not provide.
