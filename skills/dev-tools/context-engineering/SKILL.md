---
name: context-engineering
description: >-
  Lists what an agent should load for one task, and what to leave out, from
  files the user named. Use when a session is starting or the agent is drifting
  and the user wants a context list. It does not write a rules file.
license: MIT
metadata:
  category: dev-tools
  subshelf: guides
  tags: context, agent, dev
  added: "2026-12-16"
  featured: false
  source: import
  author: Addy Osmani
  authorUrl: "https://github.com/addyosmani"
  authorKind: person
  curator: Brandon
  upstream: addyosmani/agent-skills
  upstreamCommit: 57d90c8b288b6d87787e6451f24af6e095ef4488
  upstreamPath: skills/context-engineering/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Addy Osmani
---

# Context engineering

Do this one job: a context list for one task. Adapted from `addyosmani/agent-skills` at commit `57d90c8b288b` (MIT). Copyright (c) 2025 Addy Osmani

## Steps

1. Confirm the task and the files the user said are in play. If the task is missing, ask. Do not invent a stack or a rules file.
2. Split the named files into three groups: always (a rules note the user already has), this task (the spec and the source files they named), and this turn (the error or test output they pasted).
3. Name files they mentioned that this task does not need, and say to leave them out.
4. Do not write, append, or install a rules file. The list is the reply.
5. Validate that every path on the list was named by the user, and that a file they did not name is absent.

## Example

User: Task is the offer-letter skill. In play: skills/people/draft-offer/SKILL.md and the audit rules note I pasted. Leave the trading shelf out.

Agent: This task loads the draft-offer skill and the pasted audit note. Trading stays out. No rules file is written.

## Boundaries

Do not write a config file, commit, or delete anything. Show the list and wait. Do not install packages or phone a vendor. This skill does not invent files the user did not name.
