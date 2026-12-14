---
name: board-bringup-note
description: >-
  Writes a board bring-up note from power pins and peripherals the user names.
  Use when the user asks how to approach first power on a named board.
license: Apache-2.0
metadata:
  category: hardware-iot
  subshelf: boards
  tags: board, bringup, note, hardware-iot
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Board bring-up note

Writes a board bring-up note from power pins and peripherals the user names.

## Steps

1. List board, power input, and peripherals they named.
2. Order bring-up: power, clocks, then peripherals they care about.
3. Include stop voltages they stated.
4. Do not invent a schematic.
5. End with note ready or not ready.

## Example

User: ESP32-S3 module board, 5V USB input, 3V3 rail, want UART console next. Stop if 3V3 outside 3.0–3.6 V.

Agent: Power USB 5V → check 3V3 in 3.0–3.6 else stop → UART console. Note ready.

## Boundaries

Do not flash firmware or apply power yourself.
