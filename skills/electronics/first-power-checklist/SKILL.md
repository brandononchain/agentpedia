---
name: first-power-checklist
description: >-
  Writes a first-power checklist from rails and limits the user states. Use when
  the user asks what to check before applying power to a board.
license: Apache-2.0
metadata:
  category: electronics
  subshelf: bring-up
  tags: first, power, checklist, electronics
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# First power checklist

Writes a first-power checklist from rails and limits the user states.

## Steps

1. Record rails, expected voltages, and current limits they named.
2. Order checks: shorts, rail identity, then bring-up sequence they requested.
3. Include stop conditions they stated. Do not invent a limit.
4. Note probes and meters only if they named them.
5. End with ready or not ready.

## Example

User: Board has 5V input and 3V3 rail. Want continuity check for 5V-GND short, then current-limited 5V at 100 mA, then measure 3V3. Stop if 3V3 outside 3.2–3.4 V.

Agent: 1. Continuity 5V–GND. 2. Apply 5V at 100 mA limit. 3. Measure 3V3; stop if outside 3.2–3.4 V. Ready.

## Boundaries

Do not apply power, change a fuse, or override a stop condition.
