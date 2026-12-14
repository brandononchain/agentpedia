---
name: edit-pass-clarity
description: >-
  Edits a passage for clarity while preserving the author's claims. Use when the
  user asks for a clarity edit without changing meaning.
license: Apache-2.0
metadata:
  category: writing
  subshelf: edits
  tags: edit, pass, clarity, writing
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Edit pass clarity

Edits a passage for clarity while preserving the author's claims.

## Steps

1. List claims in the original.
2. Rewrite sentences for clarity without adding claims.
3. Show a short diff-style summary of changes.
4. Keep quoted material intact.
5. End with edited text and preserved-claim check.

## Example

User: Original: 'Due to the fact that latency was high, users, who were many, left.'

Agent: Edited: 'Because latency was high, many users left.' Claims preserved: high latency; users left; many users. Ready.

## Boundaries

Do not change the author's factual claims or invent tone they forbade.
