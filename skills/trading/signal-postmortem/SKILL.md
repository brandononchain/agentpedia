---
name: signal-postmortem
description: >-
  Compares a predicted trade direction with the exit the user records and
  labels the outcome. Use when the user asks to review a closed signal. It
  does not fetch a price and it does not place an order.
license: MIT
metadata:
  category: trading
  subshelf: journaling
  tags: signal, postmortem, trading
  added: "2026-12-11"
  featured: false
  source: import
  author: TraderMonty
  authorUrl: "https://github.com/tradermonty"
  authorKind: person
  curator: Brandon
  upstream: tradermonty/claude-trading-skills
  upstreamCommit: 1a5bd05a8192789bf0a79712152beed209476963
  upstreamPath: skills/signal-postmortem/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 TraderMonty
---

# Signal postmortem

Do this one job: a written outcome for one closed signal. Adapted from `tradermonty/claude-trading-skills` at commit `1a5bd05a8192` (MIT). Copyright (c) 2026 TraderMonty

## Steps

1. Confirm the symbol, the predicted direction, the entry price, the exit price, and the dates the user wrote down. If the exit price is missing, ask. Do not look up a quote.
2. Label the outcome from those two prices only. A long that exited higher, or a short that exited lower, is a true positive. The opposite is a false positive. If either price is missing, write not enough data.
3. Record a regime or a source name only when the user supplied it. Do not change a weight, a model, or a screener.
4. State the price difference as entry minus exit with the sign the user can recompute. Do not annualize it and do not call it an edge.
5. Validate that both prices and the label trace to the note, and that no order is described as sent.

## Example

User: Signal was long ACME at 20 on March 2. They exited at 18 on March 9. No regime note.

Agent: False positive, because a long exited lower. The difference is 20 minus 18. Regime stays unknown. No order is sent and no price is fetched.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide. It does not place, modify, or close an order.
