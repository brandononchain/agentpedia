---
name: load-path-sketch
description: >-
  Sketches a load path and reaction list from a geometry and loads the user
  describes. Use when the user asks how forces travel through a stated assembly.
license: Apache-2.0
metadata:
  category: materials-mech
  subshelf: statics
  tags: load, path, sketch, materials-mech
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Load path sketch

Sketches a load path and reaction list from a geometry and loads the user describes.

## Steps

1. Restate the supports, members, and applied loads the user described.
2. Name each load path from applied load to support in their terms.
3. List unknown dimensions or magnitudes instead of inventing them.
4. Note free-body cuts they asked for. Do not solve numbers they did not give.
5. Validate completeness. End with path clear or blocked on missing facts.

## Example

User: Simply supported beam, length unknown. Point load P at midspan. Want reactions at A and B qualitatively.

Agent: Supports A and B. Load P at midspan. Path: P → beam → A and B. With equal spans and midspan P, reactions share P if length is symmetric; length still unknown so magnitudes stay symbolic. Path clear qualitatively.

## Boundaries

Do not claim a numeric stress or safety factor without stated section and material data.
