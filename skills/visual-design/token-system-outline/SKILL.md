---
name: token-system-outline
description: >-
  Outlines a design-token system from colors, type, and spacing the user names.
  Use when the user asks for a token map before implementation.
license: Apache-2.0
metadata:
  category: visual-design
  subshelf: systems
  tags: token, system, outline, visual-design
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Token system outline

Outlines a design-token system from colors, type, and spacing the user names.

## Steps

1. Collect color, type, and spacing values they named.
2. Group into color, typography, space, and radius only when they provided values.
3. Name tokens in their naming style if they gave one.
4. Leave unstated themes (dark mode) as out of scope.
5. End with outline ready or blocked.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Colors: ink #10110e, paper #f4efe4, accent #0e4f57. Space: 4/8/16/32. Radius 0 and 8. No dark theme.

Agent: color.ink/paper/accent from hex given. space.1–4 = 4/8/16/32. radius.none/md = 0/8. Dark theme out of scope. Outline ready.

## Boundaries

Do not edit a Figma file or invent a semantic token the user did not define.
