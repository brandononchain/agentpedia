---
name: ap-aging-summary
description: >-
  Summarizes AP aging from invoice rows the user pastes. Use when the user asks
  for an aged payables view.
license: Apache-2.0
metadata:
  category: accounting
  subshelf: payables
  tags: ap, aging, summary, accounting
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# AP aging summary

Summarizes AP aging from invoice rows the user pastes.

## Steps

1. Bucket each invoice by due date vs the as-of date they gave.
2. Sum current, 1–30, 31–60, 61+ only from amounts supplied.
3. List vendors with the largest past-due totals.
4. Leave disputed invoices flagged if they said so.
5. End with summary ready or incomplete.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: As of 2026-12-14. Inv A due 12-01 $500. Inv B due 12-20 $200. Inv C due 10-01 $800 disputed.

Agent: Current: B $200. 1–30: A $500. 61+: C $800 disputed. Summary ready.

## Boundaries

Do not pay a vendor or change the ERP.
