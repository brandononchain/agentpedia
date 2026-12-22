---
name: strategy-pivot-designer
description: >-
  Reads backtest notes the user pastes and, when those results have stalled,
  proposes a structurally different paper strategy with a kill criterion. Use
  when the user asks for a strategy pivot after parameter tweaks stopped
  helping. It does not place an order.
license: MIT
metadata:
  category: trading
  subshelf: research
  tags: strategy, pivot, trading
  added: "2026-12-21"
  featured: false
  source: import
  author: TraderMonty
  authorUrl: "https://github.com/tradermonty"
  authorKind: person
  curator: Brandon
  upstream: tradermonty/claude-trading-skills
  upstreamCommit: da50e206162247d64853d9d77f2120aef39d7f87
  upstreamPath: skills/strategy-pivot-designer/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 TraderMonty
---

# Strategy pivot designer

Do this one job: a paper strategy pivot from backtest notes already in hand. Adapted from `tradermonty/claude-trading-skills` at commit `da50e2061622` (MIT). Copyright (c) 2026 TraderMonty.

## Steps

1. Confirm the strategy rules, the iteration notes, and the metrics the user pasted. If the notes are missing, ask. Do not fetch prices or invent a fill.
2. Say whether the paste shows a stall: a plateau, a large gap between in-sample and later results, costs that wipe out the edge, or a drawdown past the user's stated limit. If the metrics are incomplete, say review is required and stop.
3. If the notes do not show a stall, say so and do not invent a pivot.
4. If a stall is supported, propose one to three structurally different paper variants. Each variant changes the skeleton: the assumption, the setup family, or the objective. Do not only nudge a parameter.
5. For each variant, state the hypothesis, what would kill it, and the cheapest check that uses only the pasted notes.
6. Do not export an order ticket, size a position, or tell the user to take a trade.
7. Validate that every number in the writeup appears in the paste, and that a missing metric stays labeled unknown.

## Example

User: Breakout rules, six iterations. Win rate stayed near 51 percent after the stop was widened twice. Costs are 0.1 percent per trade. Max drawdown limit is 8 percent. No later-period results were pasted.

Agent: Notes a plateau after two stop changes. Later-period robustness stays unknown because it was not pasted. One paper pivot: require a failed retest before entry, with a kill if a recount of the same notes does not change the 51 percent figure. No order is drafted.

## Boundaries

Do not place an order, size a position, or invent a price, a win rate, or a row the user did not paste. Show the paper variants and wait. Do not install packages or phone a vendor.
