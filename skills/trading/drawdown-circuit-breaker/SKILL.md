---
name: drawdown-circuit-breaker
description: >-
  Compares realized losses the user lists with the daily, weekly, and monthly
  limits they state. Use when the user asks whether new risk is allowed today.
  It does not place an order and it does not look up a broker.
license: MIT
metadata:
  category: trading
  subshelf: risk
  tags: drawdown, circuit, breaker, trading
  added: "2026-12-04"
  featured: false
  source: import
  author: TraderMonty
  authorUrl: "https://github.com/tradermonty"
  authorKind: person
  curator: Brandon
  upstream: tradermonty/claude-trading-skills
  upstreamCommit: ca0a3584733b132e78c75e1149c8889c84aca1ef
  upstreamPath: skills/drawdown-circuit-breaker/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 TraderMonty
---

# Drawdown circuit breaker

Do this one job: a drawdown note from realized results the user listed. Adapted from `tradermonty/claude-trading-skills` at commit `ca0a3584733b` (MIT). Copyright (c) 2026 TraderMonty

## Steps

1. Confirm account size and the realized results the user listed, each with a date and a dollar amount. Do not look up a broker. Do not use unrealized results.
2. Use the daily, weekly, and monthly loss limits and the losing-streak count the user stated. If they ask for this method's defaults and did not state limits, use 2 percent of the account for a day, 5 percent for a week, 8 percent for a month, and a cooldown after two losing closes, and say those are the method defaults.
3. Sum realized losses inside the day, week, and month they named. A result with no date stays out of the sum.
4. Write allowed, cooldown, or halted, and the rule that fired. This is a note. It does not place, cancel, or block an order.
5. Validate the draft against that list: every dollar traces to the user, the arithmetic is shown, and the verdict is not an order.

## Example

User: Account 10000. Realized today is minus 250. This week is minus 400. This month is minus 400. Limits are 2 percent for the day, 5 percent for the week, and 8 percent for the month. No losing streak was stated. Do not send an order.

Agent: The day loss is 250, which is 2.5 percent of 10000, over the 2 percent day limit. The verdict is halted for new risk today. The week and the month are under their limits. This is a note, not an order.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not place an order, sign a transaction, or invent a price or a loss the user did not provide.
