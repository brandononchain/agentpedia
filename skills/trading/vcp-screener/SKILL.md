---
name: vcp-screener
description: >-
  Marks a volatility-contraction base on a price history the user pastes,
  including the trend, tighter ranges, and a pivot that is already in the
  series. Use when the user asks for a VCP or Minervini-style review and
  already has the prices. It does not download quotes or place an order.
license: MIT
metadata:
  category: trading
  subshelf: research
  tags: vcp, screen, trading
  added: "2026-12-08"
  featured: false
  source: import
  author: TraderMonty
  authorUrl: "https://github.com/tradermonty"
  authorKind: person
  curator: Brandon
  upstream: tradermonty/claude-trading-skills
  upstreamCommit: d8d8acb61ac4f17e9ca11a6a5cef6d1fee248cff
  upstreamPath: skills/vcp-screener/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 TraderMonty
---

# VCP screen

Do this one job: a volatility-contraction note from prices the user pasted. Adapted from `tradermonty/claude-trading-skills` at commit `d8d8acb61ac4` (MIT). Copyright (c) 2026 TraderMonty

## Steps

1. Confirm the ticker, the dates, and the highs, lows, closes, and volume the user pasted. If the history is missing, ask. Do not call a market-data service.
2. Say whether those closes show a rising stage-2 trend. If a point the check needs is missing, say unknown.
3. List the contractions in that history: each base's depth and whether the ranges get tighter than the one before.
4. Name a pivot only when it is a high already in the series. Do not invent a breakout or a target.
5. Validate that every price traces to the pasted history and that the note does not tell the user to buy or sell.

## Example

User: Ticker ACME. Last four weekly highs are 20, 18, 17, and 16.5. Closes rose into that range from 11. Volume was not supplied.

Agent: Notes a rising move from 11 into a series of lower highs, so the ranges tighten. The pivot is 20 because that high is in the paste. Volume is unknown. The note does not say to buy.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
