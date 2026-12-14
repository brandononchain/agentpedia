---
name: gameplay-loop-doc
description: >-
  Writes a gameplay loop doc from verbs and rewards the user states. Use when
  the user asks to document a core loop.
license: Apache-2.0
metadata:
  category: gaming
  subshelf: design
  tags: gameplay, loop, doc, gaming
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Gameplay loop doc

Writes a gameplay loop doc from verbs and rewards the user states.

## Steps

1. List player verbs and rewards they named.
2. Draw the loop in their order without adding systems.
3. Mark unknown economy numbers as unknown.
4. Keep scope to the loop they described.
5. End with doc ready or incomplete.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Verbs: explore, fight, loot. Reward: gear that enables harder areas. No monetization.

Agent: explore → fight → loot → stronger gear → harder areas → explore. Economy numbers unknown. Doc ready.

## Boundaries

Do not invent playtest metrics or ship design as code.
