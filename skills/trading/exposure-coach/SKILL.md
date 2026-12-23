---
name: exposure-coach
description: >-
  Writes a one-page market-posture note from breadth, regime, and exposure
  figures the user already supplied. Use when the user asks how much capital
  a plan allows, or wants a cash-priority versus new-entry note, without a
  live market scan.
license: MIT
metadata:
  category: trading
  subshelf: risk
  tags: exposure, coach, trading
  added: "2026-12-23"
  featured: false
  source: import
  author: TraderMonty
  authorUrl: "https://github.com/tradermonty"
  authorKind: person
  curator: Brandon
  upstream: tradermonty/claude-trading-skills
  upstreamCommit: 592b7b31cc41612e62ca6f8e615e9d27a7bedbb5
  upstreamPath: skills/exposure-coach/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 TraderMonty
---

# Exposure coach

Do this one job: a market-posture note from signals the user supplied. Adapted from `tradermonty/claude-trading-skills` at commit `592b7b31cc41` (MIT). Copyright (c) 2026 TraderMonty.

## Steps

1. Confirm the as-of time and every signal the user pasted: regime, breadth, current exposure, and any ceiling they already use. If the signals are missing, ask. Do not fetch a quote, a breadth print, or a flow number.
2. Restate each supplied figure with its label. Leave a missing signal unknown. Do not fill a gap from another skill or from memory.
3. If signals conflict or a required input is missing, default the note to the lower exposure the user already treats as cautious. Say which input was missing.
4. Write the posture: exposure ceiling, whether new entries are allowed under the user's own rules, and whether cash is the priority. Use only the rules the user stated.
5. Do not place an order, invent a price, or tell the user to buy or sell a name.
6. Validate that every number traces to the paste, and that the note contains no order.

## Example

User: As of Friday close. Regime note I pasted: contraction. Breadth: unknown. Current exposure: 40%. My rule: in contraction, ceiling is 25% and new entries wait.

Agent: Posture uses the contraction note and the 25% ceiling. Breadth stays unknown. Current 40% is above the stated ceiling. No ticker and no order.

## Boundaries

A posture note records supplied facts. It does not invent a quote, place an order, or tell the user to buy or sell. Show the draft and wait. Do not install packages or phone a vendor.
