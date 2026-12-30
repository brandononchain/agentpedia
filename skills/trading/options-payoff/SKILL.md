---
name: options-payoff
description: >-
  Computes an expiry payoff table for an options position from strikes,
  premiums, and quantities the user supplies. Use when the user asks how a
  spread, straddle, or other multi-leg position pays at expiration.
license: MIT
metadata:
  category: trading
  subshelf: risk
  tags: options, payoff, risk
  added: "2026-12-29"
  featured: false
  source: import
  author: Alex Yang
  authorUrl: "https://github.com/himself65"
  authorKind: person
  curator: Brandon
  upstream: himself65/finance-skills
  upstreamCommit: f318f0d19a953b8633db383c7002b359efce02a0
  upstreamPath: plugins/market-analysis/skills/options-payoff/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Alex Yang
---

# Options payoff

Do this one job: compute the expiry payoff of one options position from the legs the user supplied. Adapted from `himself65/finance-skills` at commit `f318f0d19a95` (MIT). Copyright (c) 2025 Alex Yang.

## Steps

1. Confirm each leg: call or put, long or short, strike, premium, quantity, and the contract multiplier if the user stated one. If a strike or premium is missing, ask. Do not fetch a quote or invent a premium.
2. Map the position to legs only. A debit is cash paid; a credit is cash received. Use multiplier 100 only when the user said these are standard equity contracts or left the multiplier unstated and the example is clearly a standard listed equity option. Otherwise ask.
3. Build a small expiry table at the strikes, at the breakevens, and at one price below the lowest strike and one above the highest. For each price, sum intrinsic value across legs, then subtract the net debit or add the net credit.
4. Report max profit, max loss, and breakevens only when the mapped legs support them. If a leg is missing, say the figure is unknown.
5. State the limits: this is expiry intrinsic payoff, not a live mark, not a forecast, and not an order. Implied volatility and time value are out of scope unless the user asked only for the expiry table.
6. Validate the table: each row uses only the supplied strikes, premiums, quantities, and multiplier, and the sign of each leg matches long or short.

## Example

User: Long 1 call, strike 100, premium 4. Short 1 call, strike 110, premium 1. Standard equity multiplier. Show expiry payoff.

Agent: Net debit is 3 per share, 300 per spread. At 100 the spread expires worthless and the loss is 300. At 110 and above the spread is worth 10, so the profit is 700. Breakeven is 103. No live quote is used.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent prices, implied volatility, or a fill the user did not provide. It does not place, modify, or cancel an order.
