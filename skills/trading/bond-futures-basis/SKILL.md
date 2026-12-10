---
name: bond-futures-basis
description: >-
  Computes a bond-futures gross basis from a futures price, a cash clean
  price, and a conversion factor the user supplies. Use when the user asks for
  a basis note from figures they already have. It does not place an order or
  invent a price.
license: Apache-2.0
metadata:
  category: trading
  subshelf: research
  tags: bond, futures, basis, trading
  added: "2026-12-09"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/financial-services
  upstreamCommit: 18162e3e891fc005e5e44523e392e73a1a202da8
  upstreamPath: plugins/partner-built/lseg/skills/bond-futures-basis/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Bond futures basis

Do this one job: a basis note from prices the user already pasted. Adapted from `anthropics/financial-services` at commit `18162e3e891f` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the contract, the bond the user named, and which figures are in the paste: futures price, cash clean price, conversion factor, carry, implied repo, and market repo. Ask for a missing contract name. Do not fetch a curve or call a pricing tool.
2. If futures price, cash clean price, and conversion factor are all present, gross basis equals the cash clean price minus the futures price times the conversion factor. Show the arithmetic. If any of the three is missing, gross basis is unknown.
3. If the user also pasted carry, net basis equals gross basis minus carry. If carry is missing, net basis is unknown. Do not estimate carry.
4. If the user pasted both an implied repo and a market repo, say which number is higher. Do not compute implied repo. Do not label the future rich or cheap as a trade.
5. Do not recommend a long or a short. Do not send an order. This note is not investment advice.
6. Validate every figure against the paste. Drop a number that is not in it.

## Example

User: TY contract. Futures price 110. Cash clean price of the bond they named is 108. Conversion factor 0.95. No repo and no carry. Do not send an order.

Agent: Gross basis is 108 minus 110 times 0.95, which is 108 minus 104.5, which is 3.5 price points. Carry, net basis, and both repo rates are unknown. No trade is recommended.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. Do not invent a price, a delivery date, or a cheapest-to-deliver bond the user did not name.
