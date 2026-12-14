---
name: level-checklist
description: >-
  Builds a level QA checklist from layout goals the user describes. Use when the
  user asks what to verify in a level before playtest.
license: Apache-2.0
metadata:
  category: gaming
  subshelf: levels
  tags: level, checklist, gaming
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Level checklist

Builds a level QA checklist from layout goals the user describes.

## Steps

1. List traversal, spawn, and exit checks from their goals.
2. Include softlock and boundary checks they care about.
3. Do not invent encounter counts.
4. Keep art polish separate if they said so.
5. End with checklist ready.

## Example

User: Side-scroller: left spawn, right exit, no softlock pits, coin tutorial in first 20s. Art later.

Agent: Spawn left, exit right, softlock pits, tutorial coins ≤20s. Art out of scope. Checklist ready.

## Boundaries

Do not modify scene files or claim a playtest result.
