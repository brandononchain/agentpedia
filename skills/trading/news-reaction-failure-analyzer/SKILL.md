---
name: news-reaction-failure-analyzer
description: >-
  Compares news and price reactions the user supplies and notes when the
  market did not move with news that favored a crowded side. Use when the user
  asks whether a print failed to produce the expected reaction. It does not
  fetch prices or place an order.
license: MIT
metadata:
  category: trading
  subshelf: research
  tags: news, reaction, trading
  added: "2026-12-28"
  featured: false
  source: import
  author: TraderMonty
  authorUrl: "https://github.com/tradermonty"
  authorKind: person
  curator: Brandon
  upstream: tradermonty/claude-trading-skills
  upstreamCommit: 5be313d89708209b6e9e6530bec7ac6f834e5721
  upstreamPath: skills/news-reaction-failure-analyzer/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 TraderMonty
---

# News reaction failure analyzer

Do this one job: a note on whether supplied prices moved with supplied news. Adapted from `tradermonty/claude-trading-skills` at commit `5be313d89708` (MIT). Copyright (c) 2026 TraderMonty.

This skill records a reaction. It does not fetch a quote, invent a price, or place an order.

## Steps

1. Confirm the news items, the expected direction the user stated, and the price prints around each item. If a print or a timestamp is missing, ask. Do not invent a quote, a volume, or a crowding label.
2. For each news item, copy the headline, the time, and the direction the user said would favor the crowded side. If crowding was not stated, say unknown and do not infer it.
3. Copy the price before the news and the price after the window the user named. If either print is missing, mark that event unknown.
4. Call the reaction: moved with the stated direction, moved against it, or unchanged inside the user's stated threshold. If no threshold was stated, report the raw change and do not invent a significance test.
5. Summarize only the events with complete prints. Count how many moved against the favored direction. Do not turn that count into a trade recommendation.
6. Validate that every price and headline appears in the paste. State that no order was placed and that a missing print stays unknown.

## Example

User: Crowded long stated. News: inventory draw, expected up. Print before 70.0, print after 69.4. Window: 30 minutes. Threshold: not stated.

Agent: The paste shows a move from 70.0 to 69.4 after a draw the user said should favor longs. The raw change is down 0.6. No threshold was stated, so no significance call is made. No order is placed.

## Boundaries

Do not fetch market data, invent a price, or recommend a buy or sell. Show the note and wait. This is not investment advice.
