---
name: difficulty-curve-note
description: >-
  Drafts a difficulty curve note from encounter lists and player power the user
  supplies. Use when the user asks whether difficulty ramps too fast.
license: Apache-2.0
metadata:
  category: gaming
  subshelf: design
  tags: difficulty, curve, note, gaming
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Difficulty curve note

Drafts a difficulty curve note from encounter lists and player power the user supplies.

## Steps

1. Order encounters as they listed them.
2. Compare required player power to power they said is available then.
3. Flag spikes where requirement exceeds stated power.
4. Do not invent enemy DPS.
5. End with smooth, spiked, or insufficient data.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Encounters: slime (early), elite (mid), boss (end). Player power: basic → rare gear mid → set gear end. Elite requires rare; boss requires set per design notes.

Agent: Early slime OK. Mid elite matches rare. End boss matches set. Smooth from stated notes.

## Boundaries

Do not balance live economy numbers without measurements.
