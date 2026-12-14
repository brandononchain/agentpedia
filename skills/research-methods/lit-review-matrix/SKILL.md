---
name: lit-review-matrix
description: >-
  Builds a literature matrix from papers the user already listed. Use when the
  user asks to compare sources side by side.
license: Apache-2.0
metadata:
  category: research-methods
  subshelf: lit-reviews
  tags: lit, review, matrix, research-methods
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Lit review matrix

Builds a literature matrix from papers the user already listed.

## Steps

1. Create rows for each paper they listed.
2. Columns only for fields they want (question, method, finding, limit).
3. Fill cells from their notes; mark unread papers as unread.
4. Do not invent findings.
5. End with matrix ready.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Paper A: RCT, finding +12% retention. Paper B: unread. Columns: method, finding.

Agent: A: RCT | +12% retention. B: unread | unread. Matrix ready.

## Boundaries

Do not download paywalled PDFs or fabricate citations.
