---
name: type-pairing-note
description: >-
  Proposes type roles from fonts and sizes the user already chose. Use when the
  user asks how to assign display and body roles.
license: Apache-2.0
metadata:
  category: visual-design
  subshelf: type
  tags: type, pairing, note, visual-design
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Type pairing note

Proposes type roles from fonts and sizes the user already chose.

## Steps

1. List fonts and sizes they supplied.
2. Assign display, body, and mono roles only among those fonts.
3. Flag missing sizes or line-height as unknown.
4. Keep their brand constraints.
5. End with pairing ready or gaps.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Have Fraunces for headlines and Source Serif 4 for body. Sizes not set. Need a pairing note for a docs site.

Agent: Display: Fraunces. Body: Source Serif 4. Mono: unknown. Sizes/line-height unknown. Pairing ready for roles; sizes still gaps.

## Boundaries

Do not license a font or invent a size scale the user did not ask for.
