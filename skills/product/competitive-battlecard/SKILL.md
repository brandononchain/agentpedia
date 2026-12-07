---
name: competitive-battlecard
description: >-
  Writes a one-competitor battlecard from notes the user already has. Use when
  the user wants a sales card that compares positioning, features, and
  objections without new research.
license: MIT
metadata:
  category: product
  subshelf: specs
  tags: competitive, battlecard, product
  added: "2026-12-07"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-go-to-market/skills/competitive-battlecard/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Competitive battlecard

Do this one job: a battlecard for one named competitor. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the user's product, the one competitor, and the notes in hand: features, prices, objections, and win or loss reasons. If the competitor is missing, ask. Do not research a second competitor.
2. Write a one-sentence position for each side, using only the notes. Leave founded date, funding, and headquarters unknown when they were not supplied.
3. Make a short comparison table. A cell without a source note stays "unknown". Do not mark a winner for that row.
4. List where the user's notes say they win, where the notes say they lose, and the objections the user has actually heard, each with the reply the user supplied. Do not invent a customer quote.
5. State the win pattern and the loss pattern only when the notes include them.
6. Validate the card: every claim traces to the notes, and the gaps stay labeled unknown.

## Example

User: Our product is Northwind Mail. Competitor is Boxmail. We have offline send. They have a cheaper starter tier at a price I did not write down. The objection we hear is "they are cheaper." Our reply is the offline send. No funding figures.

Agent: The card names offline send as the win and leaves the starter price unknown, so that row has no winner. The objection row uses only the reply the user gave. Funding is unknown. No quote is added.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, prices, or files the user did not provide.
