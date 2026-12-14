---
name: equipment-preuse-check
description: >-
  Produces a pre-use equipment checklist from the machine and failure modes the
  user names. Use when the user asks what to check before operating equipment.
license: Apache-2.0
metadata:
  category: agriculture
  subshelf: equipment
  tags: equipment, preuse, check, agriculture
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Equipment pre-use check

Produces a pre-use equipment checklist from the machine and failure modes the user names.

## Steps

1. Name the machine and attachments they listed.
2. Build checks from fluids, guards, and wear points they care about.
3. Include stop-if conditions they stated.
4. Do not invent a torque or pressure spec.
5. End with ready or not ready.

## Example

User: John Deere 5075E with loader. Check engine oil, hydraulic leaks, loader pins, and PTO guard. Stop if hydraulic leak visible.

Agent: Checks: engine oil level, hydraulic leaks, loader pins, PTO guard. Stop if hydraulic leak visible. Ready.

## Boundaries

Do not start the machine, bypass a guard, or clear a fault code remotely.
