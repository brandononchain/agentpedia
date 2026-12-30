---
name: prd-next
description: >-
  Names the single next task from a PRD and the progress notes the user
  supplies. Use when the user asks what to do next on a PRD, which remaining
  item unblocks the rest, or which task is still open.
license: MIT
metadata:
  category: product
  subshelf: specs
  tags: prd, next, product
  added: "2026-12-28"
  featured: false
  source: import
  author: Vlad Mocanu
  authorUrl: "https://github.com/vtmocanu"
  authorKind: person
  curator: Brandon
  upstream: vtmocanu/skills
  upstreamCommit: dd19c8cb7822ce07ef823f010e2fed7a9c10c20e
  upstreamPath: skills/agent-kit/prd/prd-next/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Vlad Mocanu
---

# PRD next task

Do this one job: the next task named from a PRD and progress notes the user supplied. Adapted from `vtmocanu/skills` at commit `dd19c8cb7822` (MIT). Copyright (c) 2026 Vlad Mocanu.

This skill recommends one task. It does not start the work.

## Steps

1. Confirm the PRD, the list of remaining items, and any progress notes. If the PRD or the remaining list is missing, ask. Do not invent a milestone, a branch, or a completed check.
2. Restate the PRD goal in one sentence from the supplied text. Mark a missing goal unknown.
3. List remaining items that the notes still mark open. Drop items the notes mark done. Do not mark an item done from a guess.
4. Name blocking items: an open item that the notes say another open item depends on. If dependencies are not stated, say they are unknown.
5. Recommend one next task: an open item with no stated blocker, preferring the item the notes say unblocks the most remaining work. If two items tie, say so and do not invent a priority score.
6. Validate that the recommended task appears in the PRD or the remaining list, that no completed item is recommended, and that the reply contains no implementation patch.

## Example

User: PRD goal: ship CSV export. Open: write the exporter; add a download button. Done: schema review. Notes say the button depends on the exporter.

Agent: Next task: write the exporter. The download button stays blocked on that item. Schema review is already done and is not recommended. No code is written.

## Boundaries

Do not create a branch, open a pull request, or implement the task. Show the recommendation and wait. This skill does not invent progress the notes did not state.
