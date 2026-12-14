---
name: retro
description: >-
  Groups sprint notes the user pastes into a retrospective and lists at most
  three actions they already named. Use when the user asks for a retro from
  team notes. It does not invent an owner, a date, or a velocity number.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: retro, product
  added: "2026-12-14"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-execution/skills/retro/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Retro

Do this one job: a retrospective note from feedback already written down. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the sprint name and the format the user chose: start/stop/continue, the four Ls, or sailboat. If they did not choose, use start/stop/continue and say so.
2. Place each pasted note into one column of that format. Notes that repeat are one theme, with the count of notes that said it. Do not add a note.
3. Record the sprint goal as achieved, partial, or missed only when the user said which. Leave velocity blank unless they supplied both the commitment and the completed figure.
4. List at most three actions that the notes already ask for. Copy an owner or a date only when a note names one. Otherwise leave that cell blank.
5. Validate that every theme traces to a pasted note, and that no owner was filled in from a guess.

## Example

User: Two notes say "reviews started late." One note says "keep the Tuesday demo." No owner, no points, no goal result.

Agent: Stop has one theme, late reviews, counted twice. Continue has the Tuesday demo. Start is empty. No action has an owner. Velocity and the goal result stay unknown.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
