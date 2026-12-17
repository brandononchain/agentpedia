---
name: backtesting-frameworks
description: >-
  Checks a backtest plan the user wrote for look-ahead, survivorship, and a
  cost they already named. Use when the user wants the plan reviewed before a
  run. It does not invent a return or place an order.
license: MIT
metadata:
  category: trading
  subshelf: research
  tags: backtest, bias, trading
  added: "2026-12-16"
  featured: false
  source: import
  author: Seth Hobson
  authorUrl: "https://github.com/wshobson"
  authorKind: person
  curator: Brandon
  upstream: wshobson/agents
  upstreamCommit: ec7a90c03fcb6a453bf79e14de611b23d04c1c53
  upstreamPath: plugins/quantitative-trading/skills/backtesting-frameworks/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2024 Seth Hobson
---

# Backtesting frameworks

Do this one job: a bias check of a backtest plan. Adapted from `wshobson/agents` at commit `ec7a90c03fcb` (MIT). Copyright (c) 2024 Seth Hobson

## Steps

1. Confirm the plan text, the date ranges the user named, and any cost they wrote down. If the plan is missing, ask. Do not call a market API or fill a price.
2. Look-ahead: say whether the plan uses a fact from after the decision time. If the plan does not say, mark it unknown.
3. Survivorship: say whether the plan includes names that later left the set. If the plan does not say, mark it unknown.
4. Cost: copy the cost the user wrote. If they wrote none, the cost is unknown. Do not invent a fee, a fill, or a return.
5. Holdout: repeat the train, validate, and test ranges only if the user named them. Do not run the backtest and do not place an order.
6. Validate that every finding quotes the plan, and that a missing cost or range stays unknown.

## Example

User: Plan: signals use the same day's close. Universe is today's index members, from 2018. Cost not stated. No order.

Agent: Look-ahead is open, because the signal uses the same day's close. Survivorship is open, because the universe is today's members. Cost is unknown. No return is computed and no order is placed.

## Boundaries

Do not place an order, send one, or delete anything. Show the note and wait. Do not install packages or phone a vendor. This skill does not invent prices, costs, or returns.
