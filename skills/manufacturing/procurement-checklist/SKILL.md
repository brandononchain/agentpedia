---
name: procurement-checklist
description: >-
  Builds a procurement checklist from vendors and lead times the user states.
  Use when the user asks what to verify before a buy.
license: Apache-2.0
metadata:
  category: manufacturing
  subshelf: procurement
  tags: procurement, checklist, manufacturing
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Procurement checklist

Builds a procurement checklist from vendors and lead times the user states.

## Steps

1. List parts, vendors, and lead times they named.
2. Check MOQ and quotes only when supplied.
3. Flag single-source risks they care about.
4. Do not send an RFQ.
5. End with ready or gaps.

## Example

User: Need 500 of PN-9. Vendor V lead 6 weeks, MOQ 1000. Alternate none. Quote expired per user.

Agent: PN-9 / V / lead 6 weeks / MOQ 1000 vs need 500 — MOQ conflict. Quote expired. Single source. Gaps before buy.

## Boundaries

Do not place an order or move funds.
