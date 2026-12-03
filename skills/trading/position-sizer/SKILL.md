---
name: position-sizer
description: >-
  Computes a share count from the account size, entry, stop, and risk the user
  states. Use when the user asks how large a long stock position is under that
  risk. It does not place an order and it does not invent a price.
license: MIT
metadata:
  category: trading
  subshelf: risk
  tags: position, sizer, trading
  added: "2026-12-03"
  featured: false
  source: import
  author: TraderMonty
  authorUrl: "https://github.com/tradermonty"
  authorKind: person
  curator: Brandon
  upstream: tradermonty/claude-trading-skills
  upstreamCommit: 92e595610827f1108c102ee3db6869631f6f43a1
  upstreamPath: skills/position-sizer/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 TraderMonty
---

# Position sizer

Do this one job: a position size from numbers the user supplied. Adapted from `tradermonty/claude-trading-skills` at commit `92e595610827` (MIT). Copyright (c) 2026 TraderMonty

## Steps

1. Confirm account size, entry, stop, and the fraction of the account to risk. If any of those is missing, ask. Do not look up a quote and do not fill a price.
2. Check that the stop is below the entry for a long. If it is not, stop and say the size cannot be computed from those two numbers.
3. Compute the risk budget as account size times the risk fraction, then the share count as that budget divided by the distance from entry to stop. Round down to a whole share unless the user asked for a fraction.
4. Apply a max position or a sector cap only when the user stated that cap. Name the method they asked for. Leave Kelly or ATR unused when they did not give the inputs those methods need.
5. Validate the draft against that list: every input is the user's, the arithmetic is shown, and the result is a size note rather than an order.

## Example

User: Account 10000. Entry 50. Stop 48. Risk 1 percent. Whole shares. Do not send an order.

Agent: Risk budget is 100. The stop is 2 below the entry, so the size is 50 shares. No quote was added. This is a size note, not an order.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not place an order, sign a transaction, or invent a price the user did not provide.
