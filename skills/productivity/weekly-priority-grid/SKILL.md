---
name: weekly-priority-grid
description: >-
  Builds a weekly priority grid from tasks and constraints the user lists. Use
  when the user asks what to prioritize this week.
license: Apache-2.0
metadata:
  category: productivity
  subshelf: planning
  tags: weekly, priority, grid, productivity
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Weekly priority grid

Builds a weekly priority grid from tasks and constraints the user lists.

## Steps

1. List tasks with effort and due dates they gave.
2. Rank by their stated rule (due date, then effort).
3. Respect hard constraints they named.
4. Do not invent meetings.
5. End with grid ready.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Tasks: tax packet due Fri hard; blog optional; code review due Wed. Rule: hard deadlines first.

Agent: 1 tax packet (Fri hard). 2 code review (Wed). 3 blog optional. Grid ready.

## Boundaries

Do not send calendar invites.
