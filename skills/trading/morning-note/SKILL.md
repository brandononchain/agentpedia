---
name: morning-note
description: >-
  Drafts a one-page morning note from overnight headlines, prints, and events
  the user already supplied. Use when the user asks for a morning note, a
  morning meeting brief, or a note on what happened overnight.
license: Apache-2.0
metadata:
  category: trading
  subshelf: research
  tags: morning, note, trading
  added: "2026-12-22"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/financial-services
  upstreamCommit: 18162e3e891fc005e5e44523e392e73a1a202da8
  upstreamPath: plugins/vertical-plugins/equity-research/skills/morning-note/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Morning note

Do this one job: a morning note from overnight facts the user supplied. Adapted from `anthropics/financial-services` at commit `18162e3e891f` (Apache-2.0). Copyright Anthropic.

## Steps

1. Confirm the coverage list, the as-of time, and the overnight notes the user pasted. If the notes are missing, ask. Do not scan a market, invent a price, or invent a headline.
2. Lead with the one development the notes mark as most important. If none is marked, say the ranking is unknown.
3. For each named company, write one line from the paste: the event, the figure if one was supplied, and the take only when the user stated a take. Leave a missing figure unknown.
4. List today's events only when the user named them, with the time they gave.
5. A trade idea appears only when the user asked for one and supplied the thesis and the risk. Do not place an order or invent a price target.
6. Keep the note to one page. Show it and wait.
7. Validate that every number and headline traces to the paste, and that no order is recommended.

## Example

User: Morning note as of 06:40 ET. Coverage: ACME. Overnight: ACME reported revenue 1.2bn versus the 1.1bn consensus I pasted. No other headline. Event today: ACME call at 08:30 ET. No trade idea.

Agent: Top line: ACME revenue 1.2bn versus 1.1bn consensus, from the paste. Call at 08:30 ET. No other headline. No price, because none was supplied. No trade idea.

## Boundaries

A morning note records supplied facts. It does not invent a quote, place an order, or tell the user to buy or sell. Show the draft and wait. Do not install packages or phone a vendor.
