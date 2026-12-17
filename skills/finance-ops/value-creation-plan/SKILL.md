---
name: value-creation-plan
description: >-
  Maps value-creation levers the user names onto an EBITDA bridge using only
  figures they supplied. Use when the user asks for a post-close value creation
  plan or an EBITDA bridge. A missing figure stays blank. This is not
  investment advice.
license: Apache-2.0
metadata:
  category: finance-ops
  subshelf: forecasts
  tags: value, creation, plan, finance
  added: "2026-12-17"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/financial-services
  upstreamCommit: 18162e3e891fc005e5e44523e392e73a1a202da8
  upstreamPath: plugins/vertical-plugins/private-equity/skills/value-creation-plan/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Value creation plan

Lay the levers the user named on a bridge from the EBITDA they stated to the EBITDA those levers add up to. A lever with no figure stays on the list with a blank amount.

Adapted from `anthropics/financial-services` at commit `18162e3e891f` (Apache-2.0). Copyright Anthropic.

## Steps

1. Copy the starting revenue and EBITDA only if the user wrote them. If EBITDA is missing, ask. Do not derive it from a margin they did not state.
2. List each lever they named: price, volume, cost, or another label they used. Do not add a lever, a hire, or a 100-day task.
3. Copy the EBITDA impact they gave for that lever. If they gave no impact, leave the cell blank. Do not split one number across levers.
4. The bridge total is the starting EBITDA plus the impacts that have figures. Show the count of blank levers beside the total.
5. Validate the total by adding the starting EBITDA and each filled impact again. If a figure was not in the notes, remove it before showing the draft.

## Example

User: EBITDA starts at 10. A price change they already modeled adds 2. A cost cut is named and not quantified. No headcount plan.

Agent: Start 10. Price lever 2. Cost lever is listed and blank. Bridge total is 12 from the one filled impact. One lever is blank. No hire is added. 10 plus 2 is 12.

## Boundaries

This is bookkeeping support for figures the user already has. It is not tax, audit, or investment advice. Do not sign an agreement, set a target they did not state, or build a dashboard. Show the bridge and wait.
