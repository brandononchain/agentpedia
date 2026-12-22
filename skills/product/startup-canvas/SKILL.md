---
name: startup-canvas
description: >-
  Fills a Startup Canvas from the strategy and business-model facts the user
  states: vision, segments, value, trade-offs, metrics, costs, and revenue. Use
  when the user asks for a startup canvas for a new product. A box they did not
  speak to stays unknown.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: startup, canvas, product
  added: "2026-12-18"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-product-strategy/skills/startup-canvas/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Startup canvas

Fill the strategy boxes and the business-model boxes from facts the user already stated. Keep the two parts separate. Do not invent a segment, a price, or a cost.

Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn.

## Steps

1. Confirm the product and the customer problem in the user's words. If either is missing, ask. Do not open a Lean Canvas or a Business Model Canvas unless they asked for one.
2. Fill vision, market segments, relative costs, value proposition, trade-offs, key metrics, growth, capabilities, and Can't/Won't only with facts they stated. Mark a box unknown when they did not speak to it.
3. Fill cost structure and revenue streams the same way. Do not add a price, a channel, or a cost they did not name.
4. List a hypothesis only when they already called it an assumption. Do not turn an unknown box into a test they did not write.
5. Validate that every filled box traces to the user, that strategy and business model stay in separate parts, and that a blank box stays labeled unknown.

## Example

User: A docs host for a team that already writes markdown. The problem is copy-paste into chat. Vision: fewer lost notes. No price, no cost, no metric.

Agent: Vision and the problem are filled from those sentences. Segments, price, cost, and the metric stay unknown. No experiment is added.

## Boundaries

Do not publish the canvas, invent revenue, or pick a beachhead. Show the draft and wait.
