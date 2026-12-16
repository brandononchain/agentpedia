---
name: incremental-implementation
description: >-
  Cuts a multi-file change into the next thin slice and the check that would
  show that slice works. Use when the user wants a large change landed in
  steps. It stops before a commit.
license: MIT
metadata:
  category: dev-tools
  subshelf: guides
  tags: incremental, slice, dev
  added: "2026-12-16"
  featured: false
  source: import
  author: Addy Osmani
  authorUrl: "https://github.com/addyosmani"
  authorKind: person
  curator: Brandon
  upstream: addyosmani/agent-skills
  upstreamCommit: 57d90c8b288b6d87787e6451f24af6e095ef4488
  upstreamPath: skills/incremental-implementation/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Addy Osmani
---

# Incremental implementation

Do this one job: the next thin slice. Adapted from `addyosmani/agent-skills` at commit `57d90c8b288b` (MIT). Copyright (c) 2025 Addy Osmani

## Steps

1. Confirm the change and the check the user named. If the change is one file and already small, say so and stop. Do not invent the rest of the feature.
2. Name one slice that leaves a path working: the files it touches and the behavior a user of that path can see.
3. Do only that slice. When the user named a check, run it and quote what it printed. If they did not name a check, ask before running one.
4. Stop. Show the slice, the files, and the check output. Do not start the next slice and do not commit.
5. Validate that the slice is one path, the other paths are still listed as later, and no commit was made.

## Example

User: Add create and list for tasks. Check for this slice: the create test. Do not commit.

Agent: Slice 1 is create, with the create test. List stays later. The create test output is quoted. No commit.

## Boundaries

Do not commit, push, or delete anything. Show the slice and wait. Do not install packages or phone a vendor. This skill does not invent files or checks the user did not ask for.
