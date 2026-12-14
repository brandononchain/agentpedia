---
name: inventory-snapshot-note
description: >-
  Summarizes inventory from a stock export the user pastes. Use when the user
  asks what is on hand versus reorder points.
license: Apache-2.0
metadata:
  category: manufacturing
  subshelf: inventory
  tags: inventory, snapshot, note, manufacturing
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Inventory snapshot note

Summarizes inventory from a stock export the user pastes.

## Steps

1. Compare on-hand to reorder points they supplied.
2. List SKUs below reorder.
3. Ignore locations they said to exclude.
4. Do not invent demand forecasts.
5. End with snapshot ready.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: SKU A on-hand 12 reorder 20. SKU B on-hand 50 reorder 10. Exclude quarantine bin.

Agent: Below reorder: A (12 < 20). B ok. Quarantine excluded. Snapshot ready.

## Boundaries

Do not adjust inventory in the WMS.
