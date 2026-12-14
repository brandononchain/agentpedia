---
name: engine-project-checklist
description: >-
  Builds an engine project checklist from the stack and modules the user names.
  Use when the user asks what to set up before gameplay work.
license: Apache-2.0
metadata:
  category: gaming
  subshelf: engines
  tags: engine, project, checklist, gaming
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Engine project checklist

Builds an engine project checklist from the stack and modules the user names.

## Steps

1. Record engine version and modules they named.
2. List project settings they care about (input, scenes, build targets).
3. Do not invent plugin versions.
4. Order setup steps from their priorities.
5. End with checklist ready or gaps.

## Example

User: Godot 4.3, 2D only, need input map and one main scene. Export later.

Agent: Godot 4.3 / 2D. Steps: project create, input map, main scene. Export out of scope. Ready.

## Boundaries

Do not install engine binaries or publish a build.
