---
name: ar-aging-summary
description: >-
  Summarizes AR aging from customer invoice rows the user pastes. Use when the
  user asks for an aged receivables view.
license: Apache-2.0
metadata:
  category: accounting
  subshelf: receivables
  tags: ar, aging, summary, accounting
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# AR aging summary

Summarizes AR aging from customer invoice rows the user pastes.

## Steps

1. Bucket invoices by due date vs the as-of date they gave.
2. Sum buckets only from supplied amounts.
3. List top past-due customers.
4. Note collection status only when provided.
5. End with summary ready or incomplete.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: As of 2026-12-14. Cust X inv due 11-01 $1,200. Cust Y due 12-10 $300 open.

Agent: 1–30: Y $300. 31–60: X $1,200. Summary ready.

## Boundaries

Do not email a customer or apply cash.
