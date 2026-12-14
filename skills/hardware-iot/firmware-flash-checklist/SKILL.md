---
name: firmware-flash-checklist
description: >-
  Builds a firmware flash checklist from image identity and recovery steps the
  user states. Use when the user asks what to verify before flashing.
license: Apache-2.0
metadata:
  category: hardware-iot
  subshelf: firmware
  tags: firmware, flash, checklist, hardware-iot
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Firmware flash checklist

Builds a firmware flash checklist from image identity and recovery steps the user states.

## Steps

1. Record image name, version, and target board they gave.
2. List backup/recovery steps only as they described.
3. Confirm cable/port identity from their notes.
4. Do not run flash commands.
5. End with ready or not ready.

## Example

User: Image app-1.2.3.bin for board rev C. Backup existing via vendor tool. Use USB-C port labeled UART. Recovery: hold BOOT.

Agent: Target rev C / app-1.2.3.bin / backup via vendor tool / UART USB-C / recovery BOOT. Ready. Commands not run.

## Boundaries

Do not flash a device or disable secure boot.
