---
name: futures-position-sizer
description: >-
  Computes a futures contract count from equity, a risk percent, entry, stop,
  tick size, and tick value the user supplies. Use when the user asks how many
  contracts fit a fixed risk. It does not place an order and it does not look
  up a contract spec.
license: MIT
metadata:
  category: trading
  subshelf: risk
  tags: futures, position, sizer, trading
  added: "2026-12-17"
  featured: false
  source: import
  author: TraderMonty
  authorUrl: "https://github.com/tradermonty"
  authorKind: person
  curator: Brandon
  upstream: tradermonty/claude-trading-skills
  upstreamCommit: 34e5657260bdc289baf3079a61cfbd211cd96dd1
  upstreamPath: skills/futures-position-sizer/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 TraderMonty
---

# Futures position sizer

Size a futures position from numbers the user typed. This is arithmetic. It is not a recommendation to take the trade.

Adapted from `tradermonty/claude-trading-skills` at commit `34e5657260bd` (MIT). Copyright (c) 2026 TraderMonty.

## Steps

1. Collect equity, risk percent, entry, stop, tick size, and tick value. If any input is missing or not positive, or if entry equals stop, stop and ask. Do not look up a multiplier or a tick value.
2. Risk cash is equity times risk percent. Price distance is the absolute difference of entry and stop. Dollars per price unit is tick value divided by tick size. Risk per contract is price distance times dollars per price unit.
3. Contract count is the risk cash divided by the risk per contract, rounded down to a whole contract. Show the unused risk cash. Do not round up.
4. State the assumption in one line: the stop is the exit, and fees are not included unless the user added them to the stop distance. Direction does not change the count.
5. Validate by checking that contract count times risk per contract is less than or equal to risk cash, and that one more contract would exceed it. Do not place an order.

## Example

User: Equity 100000. Risk 1 percent. Entry 5000. Stop 4980. Tick size 0.25. Tick value 12.50. No fees.

Agent: Risk cash is 1000. Distance is 20. Dollars per price unit is 50. Risk per contract is 1000. Count is 1. Unused risk cash is 0. Two contracts would risk 2000, which exceeds 1000. No order is sent.

## Boundaries

Do not place, cancel, or suggest an order. Do not fetch a quote or a contract spec. Show the count and wait.
