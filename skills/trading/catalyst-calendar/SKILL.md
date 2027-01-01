---
name: catalyst-calendar
description: >-
  Builds a dated catalyst calendar from earnings dates, conferences, product
  events, and macro prints the user supplies. Use when the user asks for a
  catalyst calendar, upcoming events, or what is coming up in a coverage list.
  It does not invent a date or recommend a trade.
license: Apache-2.0
metadata:
  category: trading
  subshelf: research
  tags: catalyst, calendar, trading
  added: "2027-01-01"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/financial-services
  upstreamCommit: 18162e3e891fc005e5e44523e392e73a1a202da8
  upstreamPath: plugins/vertical-plugins/equity-research/skills/catalyst-calendar/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Catalyst calendar

Do this one job: list upcoming catalysts from dates the user supplied. Adapted from `anthropics/financial-services` at commit `18162e3e891f` (Apache-2.0). Copyright Anthropic.

This shelf records events. It does not place orders, invent a date, or say to buy or sell.

## Steps

1. Record the coverage names, the as-of date, and the timezone the user stated. If the as-of date is missing, ask. Do not assume today.
2. For each event the user supplied, write the date, the name, the event type, and the source they named. Skip an event with no date and list it as unknown.
3. Sort the dated events from soonest to latest. Keep events outside the user's window in a separate later list only when they asked for that window.
4. Write one line per name that has no dated event in the supplied notes. Do not fill a date from memory or from a calendar the user did not paste.
5. Validate the calendar: every date traces to a supplied note, no price or position is added, and no trade is recommended.

## Example

User: As of 2027-01-01 UTC. Coverage: Northwind. Earnings on 2027-01-22, source the company note they pasted. No conference date supplied.

Agent: Northwind earnings on 2027-01-22, source the pasted company note. Conference date unknown. No trade is recommended.

## Boundaries

Do not place an order, invent a date, or tell the user to position ahead of an event. Show the calendar and wait. This skill does not invent names, dates, or sources the user did not provide.
