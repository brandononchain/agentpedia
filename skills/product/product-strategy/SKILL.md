---
name: product-strategy
description: >-
  Fills a product strategy canvas from facts the user already stated: who it is
  for, the trade-off, and what stays unknown. Use when the user asks for a
  product strategy or a strategy canvas and does not want a metric invented.
license: MIT
metadata:
  category: product
  subshelf: specs
  tags: product, strategy
  added: "2026-12-16"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-product-strategy/skills/product-strategy/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Product strategy

Do this one job: a strategy canvas. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the product, the segment the user named, and any constraint they stated. If the product is missing, ask. Do not add a competitor, a price, or a user count.
2. Write only the sections the user's facts can fill, from vision, segment, cost position, value, trade-off, metric, growth, capability, and defensibility. Mark every other section unknown.
3. The trade-off names one thing the user said the product will not do. If they did not say that, the trade-off stays unknown.
4. A metric appears only when the user named it. Do not invent a north-star number, a channel, or a moat.
5. Validate the canvas: every filled line traces to a fact the user stated, and every gap is labeled unknown.

## Example

User: Docs product for support leads. They will not build a chat widget this year. No revenue figure. No competitor named.

Agent: Segment is support leads. Trade-off is no chat widget. Vision, cost position, value, metric, growth, capability, and defensibility are unknown. No revenue figure and no competitor are added.

## Boundaries

Do not publish the canvas, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
