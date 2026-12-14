---
name: layout-critique
description: >-
  Critiques a layout from structure and hierarchy the user describes. Use when
  the user asks whether a page composition holds together.
license: Apache-2.0
metadata:
  category: visual-design
  subshelf: layout
  tags: layout, critique, visual-design
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Layout critique

Critiques a layout from structure and hierarchy the user describes.

## Steps

1. Restate the regions, hierarchy, and constraints they described.
2. Note competing focal points and alignment issues only from that description.
3. Suggest at most three structural changes tied to their goals.
4. Do not invent brand colors or a new grid they did not request.
5. End with hold, revise, or insufficient description.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Hero headline left, three equal cards below fighting for attention, primary CTA in the footer only. Goal: one clear next step above the fold.

Agent: Hierarchy: hero ok; cards compete; primary CTA below fold. Revise: elevate one CTA above the fold; demote or sequence the cards. Hold not earned yet.

## Boundaries

Do not ship pixels, generate a mock, or claim accessibility scores without measured contrast.
