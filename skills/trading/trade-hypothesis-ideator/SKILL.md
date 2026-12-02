---
name: trade-hypothesis-ideator
description: >-
  Writes falsifiable trade hypotheses from logs, journal notes, or observations
  the user pastes, each with a kill criterion. Use when the user wants
  experiment ideas from trades they already recorded. It does not place an
  order.
license: MIT
metadata:
  category: trading
  subshelf: research
  tags: hypothesis, journal, research, trading
  added: "2026-12-02"
  featured: false
  source: import
  author: TraderMonty
  authorUrl: "https://github.com/tradermonty"
  authorKind: person
  curator: Brandon
  upstream: tradermonty/claude-trading-skills
  upstreamCommit: 9d83e780186940c9e2fff093c8eb5aa9a76ad2c2
  upstreamPath: skills/trade-hypothesis-ideator/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 TraderMonty
---

# Trade hypothesis ideator

Do this one job: falsifiable trade hypotheses from notes already in hand. Adapted from `tradermonty/claude-trading-skills` at commit `9d83e7801869` (MIT). Copyright (c) 2026 TraderMonty

## Steps

1. Confirm which of these the user pasted: a trade log, journal lines, market observations. Ask for a missing paste instead of fetching a feed. Do not invent a fill, a price, or a ticker.
2. List the evidence in the paste: counts, instruments, and the window. A sample too small to support a pattern stays labeled small.
3. Write one to five hypotheses. Each one says what would be true in the log, what would falsify it, and the cheapest check that uses only those rows.
4. Mark each card pursue, revise, or discard. Discard a card that needs data the paste does not contain. Revise a card that mixes two ideas.
5. Do not export an order ticket or a strategy file. The result is the card list.
6. Validate the cards against the paste. Drop a number that is not in the log.

## Example

User: Last 12 closed trades, all index futures, held under two hours. Eight of the 12 losers were entered in the first 15 minutes. No other market data is attached.

Agent: One hypothesis: early-session entries in this log lose more often than later entries. Kill it if a recount of these 12 rows does not show that 8-of-12 split. Sample is 12 trades, so the card is revise, not a rule. No other ticker is added. No order is drafted.

## Boundaries

Do not place an order, size a position, or tell the user to take a trade. Show the cards and wait. Do not install packages or phone a vendor. Do not invent a price, a win rate, or a row the user did not paste.
