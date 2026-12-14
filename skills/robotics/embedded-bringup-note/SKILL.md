---
name: embedded-bringup-note
description: >-
  Writes a first-power bring-up note for a robot board or MCU from stated rails,
  boot pins, and console facts. Use when the user asks for a bring-up checklist
  before applying power.
license: Apache-2.0
metadata:
  category: robotics
  subshelf: hardware-embedded
  tags: bring-up, mcu, board, robotics
  added: "2026-12-12"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Embedded bring-up note

Write a first-power note from facts the user supplies about rails, boot pins, and console. Do not flash firmware or apply power.

## Steps

1. Record the board or MCU name, the supply rails they named (voltage and connector), and the ground reference. If a required rail is missing, the note is not ready.
2. Copy boot-mode pins and expected levels from their text. Label unknown straps instead of guessing.
3. Name the console: port, baud, and connector they stated. If console access is unstated, write "console: not stated".
4. List first checks they want after power is allowed (LED, current draw limit, USB enumerate). Do not add checks they did not name.
5. Check every voltage and pin against the user's text. End with ready or not ready. Not ready if a rail, boot strap, or who may apply power is missing.

## Example

User: Board is STM32 Nucleo-F446RE. Rail is 5 V USB only. BOOT0 pulled low for flash boot. Console is ST-Link VCP at 115200 8N1. Only Alex may plug USB after current limit is set to 100 mA on the bench supply sense.

Agent: Board: Nucleo-F446RE. Rails: 5 V USB. Boot: BOOT0 low (flash). Console: ST-Link VCP 115200 8N1. Power gate: Alex after 100 mA limit. Ready. The note does not apply power or flash firmware.

## Boundaries

Do not flash firmware, toggle boot pins, or apply power. Do not invent rail voltages or console settings.
