---
name: control-evidence-index
description: >-
  Indexes control evidence documents the user lists against controls they name.
  Use when the user asks what evidence is on hand for a control.
license: Apache-2.0
metadata:
  category: security-ops
  subshelf: controls
  tags: control, evidence, index, security-ops
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Control evidence index

Indexes control evidence documents the user lists against controls they name.

## Steps

1. Map each control id to files or links they provided.
2. Mark controls with no evidence as gaps.
3. Do not invent an auditor conclusion.
4. Keep dates as supplied.
5. End with index ready.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: CC6.1 → access-review-2026-11.pdf. CC7.2 → no file. Dates: review Nov 2026.

Agent: CC6.1: access-review-2026-11.pdf (Nov 2026). CC7.2: gap. Index ready.

## Boundaries

Do not claim SOC 2 certification or alter evidence files.
