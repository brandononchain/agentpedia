---
name: bom-review-from-lines
description: >-
  Reviews a bill of materials from lines the user pastes. Use when the user asks
  whether a BOM is complete before ordering.
license: Apache-2.0
metadata:
  category: manufacturing
  subshelf: bom
  tags: bom, review, from, manufacturing
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# BOM review from lines

Reviews a bill of materials from lines the user pastes.

## Steps

1. List each part, qty, and manufacturer pn they provided.
2. Flag missing qty, open placeholders, and duplicate lines.
3. Do not invent a substitute part.
4. Sum extended cost only if unit costs were supplied.
5. End with complete, gaps, or blocked.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: R1 10k 1%, qty 100, pn CRCW060310K0FKEA. U1 MCU qty blank. C1 placeholder TBD.

Agent: R1 ok. U1 qty missing. C1 TBD placeholder. Gaps.

## Boundaries

Do not place a purchase order.
