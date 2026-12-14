---
name: signal-integrity-note
description: >-
  Turns a stated capture and interface into a signal-integrity note. Use when
  the user supplies edge rates or a scope description and asks what to check.
license: Apache-2.0
metadata:
  category: electronics
  subshelf: signals
  tags: signal, integrity, note, electronics
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Signal integrity note

Turns a stated capture and interface into a signal-integrity note.

## Steps

1. Copy the interface, voltage, and length or topology they stated.
2. List checks tied to those facts (ringing, undershoot, timing) without inventing a measurement.
3. Quote any numbers from their capture. Leave unmeasured items unknown.
4. Suggest only the next probe point they can name from the schematic they described.
5. End with concerns listed or insufficient capture.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: SPI at 3V3, 8 MHz, 10 cm ribbon. Scope shows ~1 V undershoot on clock at receiver. No setup/hold numbers.

Agent: Interface SPI 3V3 8 MHz over 10 cm ribbon. Capture: ~1 V clock undershoot at receiver. Setup/hold unknown. Concern: undershoot vs receiver rating unknown until datasheet limit is supplied.

## Boundaries

Do not claim a bit error rate or redesign a board from one screenshot.
