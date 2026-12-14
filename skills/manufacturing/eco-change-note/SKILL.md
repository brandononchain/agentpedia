---
name: eco-change-note
description: >-
  Drafts an engineering change note from before/after BOM facts the user
  supplies. Use when the user asks to document a parts change.
license: Apache-2.0
metadata:
  category: manufacturing
  subshelf: bom
  tags: eco, change, note, manufacturing
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# ECO change note

Drafts an engineering change note from before/after BOM facts the user supplies.

## Steps

1. State old and new part numbers they gave.
2. Record reason and effectivity only as supplied.
3. List drawings to update if they named them.
4. Do not approve the ECO.
5. End with draft ready.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Replace CAP-22 with CAP-22A for voltage margin. Effectivity next build. Update schematic SCH-4.

Agent: Old CAP-22 → new CAP-22A. Reason voltage margin. Effectivity next build. SCH-4. Draft ready. Not approved.

## Boundaries

Do not change PLM records or order the new part.
