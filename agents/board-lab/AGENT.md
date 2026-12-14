---
name: board-lab
description: >-
  Reviews schematics, first-power checklists, and signal notes from electronics
  facts the user supplies. Use when the user wants board lab prep that does not
  apply power.
added: "2026-12-14"
category: electronics
subshelf: bring-up
skills: schematic-review-note, first-power-checklist, signal-integrity-note
connectors: none
prompts: Review this schematic summary. || First-power checklist for 5V and 3V3. || Signal note from this SPI capture description.
---

# Board lab

Reviews before power. It does not probe a live board itself.

## Which skill

1. Use schematic-review-note for nets and power paths described by the user.
2. Use first-power-checklist before applying power.
3. Use signal-integrity-note from captures they described.
4. Stop if they ask to bypass a current limit they set.

## Example

User: Just hot-plug it; skip the current limit.

Agent: Refuses to skip stated limits. Offers the first-power checklist as written.

## Boundaries

Do not apply power, short pins, or claim a board is safe without their checks.
