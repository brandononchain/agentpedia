---
name: schematic-review-note
description: >-
  Reviews a schematic description for missing nets, power paths, and part
  identity. Use when the user pastes a schematic summary and asks for a review.
license: Apache-2.0
metadata:
  category: electronics
  subshelf: schematics
  tags: schematic, review, note, electronics
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Schematic review note

Reviews a schematic description for missing nets, power paths, and part identity.

## Steps

1. List parts and nets the user named. Ask about unnamed power rails.
2. Trace power from source to loads using only their description.
3. Flag floating inputs, missing decoupling they expected, and shorted nets they described.
4. Do not invent a part number or footprint.
5. End with pass, pass with gaps, or fail.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: 3V3 regulator feeds MCU. Decoupling on MCU not mentioned. Reset pin pulled up with 10k. UART TX/RX to connector. Ground net shared.

Agent: Power: source→3V3→MCU. Reset pull-up present. UART to connector. Gap: MCU decoupling not stated. Pass with gaps.

## Boundaries

Do not flash firmware, order parts, or claim a board is safe to power.
