---
name: gtm-strategy
description: >-
  Writes a go-to-market plan from the product, segment, channels, and
  constraints the user supplies, including messaging and a launch sequence.
  Use when the user asks for a GTM plan, a launch strategy, or a plan for a
  new market.
license: MIT
metadata:
  category: sales-gtm
  subshelf: discovery
  tags: gtm, strategy, sales
  added: "2026-12-21"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-go-to-market/skills/gtm-strategy/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# GTM strategy

Do this one job: a go-to-market plan from facts the user already stated. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn.

## Steps

1. Confirm the product, the target segment, the channels the user named, and any research or constraints. If the segment is missing, ask. Do not invent a market size, a budget, or a customer quote.
2. List only the channels the user named, or ask which channels are in scope. For each channel, say why it fits the stated segment, using only supplied facts.
3. Draft messaging for that segment: the problem, the offer, and the proof the user actually has. Mark missing proof as unknown.
4. Propose a launch sequence: before, during, and after. Leave dates blank unless the user supplied them.
5. List success metrics the user named. If none were named, propose metric names only, with targets left blank.
6. Name the risks that follow from the supplied constraints. Do not add a competitor the user did not mention.
7. Validate that every channel, claim, and date traces to the user, and that gaps stay labeled unknown.

## Example

User: Product is a changelog CLI for small engineering teams. Segment is staff engineers. Channels are a founder X account and a waitlist. No budget and no launch date yet.

Agent: Plan uses those two channels only. Messaging names the CLI and the staff-engineer reader. Launch date and budget stay blank. No market-size figure is added.

## Boundaries

Do not send a campaign, post, or invent social proof. Do not invent prices, budgets, or metrics. Show the plan and wait. Do not install packages or phone a vendor.
