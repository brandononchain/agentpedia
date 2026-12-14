---
name: comp-sheet-from-sales
description: >-
  Lays sold comps the user supplies into a comparison sheet. Use when the user
  asks to organize comparable sales without pricing advice.
license: Apache-2.0
metadata:
  category: real-estate
  subshelf: listings
  tags: comp, sheet, from, real-estate
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Comp sheet from sales

Lays sold comps the user supplies into a comparison sheet.

## Steps

1. Tabulate address, sale price, date, beds, baths, and area from their list.
2. Compute only simple averages they request from those rows.
3. Do not adjust for condition unless they gave adjustment amounts.
4. Label the sheet as raw comps, not an appraisal.
5. End with sheet ready or insufficient rows.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Comp1 400k 2026-06 3/2 1400sqft. Comp2 420k 2026-08 3/2 1500sqft. Want average price.

Agent: Average sale price (400k+420k)/2 = 410k from two rows. Raw comps sheet ready. Not an appraisal.

## Boundaries

Do not set an asking price or claim market value.
