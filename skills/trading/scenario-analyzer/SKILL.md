---
name: scenario-analyzer
description: >-
  Writes an 18-month scenario note from a headline the user already pasted.
  Use when the user asks what a news line could mean over that horizon. It
  does not recommend a ticker, invent a price, or place an order.
license: MIT
metadata:
  category: trading
  subshelf: research
  tags: scenario, headline, trading
  added: "2026-12-10"
  featured: false
  source: import
  author: TraderMonty
  authorUrl: "https://github.com/tradermonty"
  authorKind: person
  curator: Brandon
  upstream: tradermonty/claude-trading-skills
  upstreamCommit: 6a86a3b2e61fe52f7205b385c800e18a4ede572d
  upstreamPath: skills/scenario-analyzer/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 TraderMonty
---

# Scenario analyzer

Do this one job: a scenario note from a headline the user pasted. Adapted from `tradermonty/claude-trading-skills` at commit `6a86a3b2e61f` (MIT). Copyright (c) 2026 TraderMonty

## Steps

1. Confirm the headline and any horizon the user set. If they set none, use 18 months and say so. Ask for a missing headline. Do not fetch news and do not invent a price.
2. Name the entities and the numbers that are actually in the headline. Mark anything else unknown.
3. Write three paths over that horizon: a base path that restates the headline, a path where the stated move is larger, and a path where it is reversed or does not stick. Each path is a sentence. Do not attach a probability the user did not give.
4. For each path, list first-order effects that follow from the headline's own words, then say second-order effects are unknown unless the user already stated them. Do not name a ticker to buy or sell.
5. This note is not investment advice. Do not recommend a position and do not send an order.
6. Validate every figure against the headline. Drop a number that is not in it.

## Example

User: Headline only: "OPEC+ agrees to cut oil production by 2 million barrels per day." No prices. Do not recommend a stock.

Agent: Three 18-month paths from that cut, with the 2 million barrels figure kept and every price marked unknown. No ticker is named and no order is sent.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. Do not invent a price, a probability, or a portfolio. This skill does not place an order.
