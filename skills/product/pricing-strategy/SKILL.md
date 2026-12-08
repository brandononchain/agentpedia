---
name: pricing-strategy
description: >-
  Designs one pricing model from the value, the alternative, and the competitor
  prices the user supplies. Use when the user asks how to price a product,
  compare freemium with paid, or review a price change.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: pricing, strategy, product
  added: "2026-12-08"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-product-strategy/skills/pricing-strategy/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Pricing strategy

Do this one job: a pricing model from facts the user supplied. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the product, the buyer, the alternative they named, and any prices or willingness-to-pay notes they supplied.
2. Restate the value in the user's words. Include time saved, revenue, or cost only when they stated the number.
3. Recommend one model that fits those facts: flat, per-seat, usage, tiered, freemium, or value-based. Say which alternatives wait, and why.
4. Place the user's price next to competitor prices they supplied. If they supplied none, write "competitor prices not supplied".
5. Validate that no price, elasticity, or willingness-to-pay figure was invented.

## Example

User: The API is billed per request. A buyer said a failed nightly job costs them about $400. Competitor A is $20 a month for 10,000 calls. We have no survey.

Agent: Recommends usage pricing because the user bills per request. Notes the $400 job cost as the only willingness-to-pay figure supplied. Places $20 for 10,000 calls as the only competitor price. Writes "no survey" instead of an elasticity estimate.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
