---
name: gtm-motions
description: >-
  Scores seven go-to-market motions from the offer, the buyer, and the
  constraints the user states, and names a primary motion. Use when the user
  asks which GTM motion to start with. It does not send a campaign or invent
  a budget.
license: MIT
metadata:
  category: sales-gtm
  subshelf: discovery
  tags: gtm, motions, sales
  added: "2026-12-11"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-go-to-market/skills/gtm-motions/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# GTM motions

Do this one job: pick a starting motion from facts the user already has. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the offer, the buyer, the price band if stated, and the constraint (team size, budget, or time). If the buyer is missing, ask. Do not invent a contract value.
2. Score only the motions the user gave evidence for, among inbound, outbound, paid, community, partners, account-based, and product-led. A motion with no evidence stays unknown. Do not name a vendor tool.
3. Name one primary motion and at most one secondary when two scores are supported. Say which fact earned each score. Do not prescribe a 90-day plan the user did not ask for.
4. If the user gave no budget, do not rank paid above a motion they can run without spend. Say the budget is unknown.
5. Validate that every score cites a supplied fact, and that the note does not tell anyone to send a message.

## Example

User: A developer tool with a free tier, one founder, and no ad budget. Buyers are engineers who already try tools alone.

Agent: Product-led is the primary motion because of the free tier and solo trying. Paid stays unknown because no budget was given. No campaign is sent and no ad vendor is named.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide. It does not send email or buy ads.
