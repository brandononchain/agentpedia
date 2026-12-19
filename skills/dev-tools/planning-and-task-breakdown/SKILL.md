---
name: planning-and-task-breakdown
description: >-
  Breaks one spec the user supplies into ordered tasks, each with a check. Use
  when the user asks to split work before implementation. It does not write
  the code.
license: MIT
metadata:
  category: dev-tools
  subshelf: guides
  tags: planning, task, breakdown, dev
  added: "2026-12-17"
  featured: false
  source: import
  author: Addy Osmani
  authorUrl: "https://github.com/addyosmani"
  authorKind: person
  curator: Brandon
  upstream: addyosmani/agent-skills
  upstreamCommit: 57d90c8b288b6d87787e6451f24af6e095ef4488
  upstreamPath: skills/planning-and-task-breakdown/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Addy Osmani
---

# Planning and task breakdown

Turn one spec into an ordered list of tasks. Each task has one check taken from the spec. Do not start the implementation.

Adapted from `addyosmani/agent-skills` at commit `57d90c8b288b` (MIT). Copyright (c) 2025 Addy Osmani.

## Steps

1. Confirm the spec text. If a requirement is ambiguous, ask. Do not add a requirement that is not in the spec.
2. List tasks in the order the spec implies. A task that the spec does not mention is left out, including tests the spec did not ask for.
3. Give each task one acceptance check copied from the spec. If the spec has no check for that task, mark the check unknown.
4. Note a dependency only when one task's check cannot be done until another task exists. Do not estimate hours, people, or files they did not name.
5. Validate that every task and every check quotes or restates the spec, and that the list contains no code.

## Example

User: Spec: add a CSV export. The header row must match the on-screen columns. Do not estimate hours.

Agent: Task 1 is the export. Its check is a header row that matches the on-screen columns. No second task is added. No hours and no code.

## Boundaries

Do not write the code, commit, or delete files. Show the task list and wait. Do not invent a file path.
