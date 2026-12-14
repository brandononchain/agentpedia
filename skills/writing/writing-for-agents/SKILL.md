---
name: writing-for-agents
description: >-
  Writing documents for agents. Use when creating or editing skills, or
  modifying AGENTS.md or CLAUDE.md
license: MIT
metadata:
  category: writing
  subshelf: outlines
  tags: writing, for, agents
  added: "2026-12-14"
  featured: false
  source: import
  author: Matt Pocock
  authorUrl: "https://github.com/mattpocock"
  authorKind: person
  curator: Brandon
  upstream: mattpocock/skills
  upstreamCommit: dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf
  upstreamPath: skills/productivity/writing-for-agents/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Matt Pocock
---

# Writing for agents

Do this one job: a writing for agents. Adapted from `mattpocock/skills` at commit `dc4eb4d7e5e8` (MIT). Copyright (c) 2026 Matt Pocock

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. Front-load the leading word: the pointer is where it does its triggering work.
3. One trigger per branch. Synonyms that rename a single branch are one branch written twice; collapse them and keep only genuinely distinct branches.
4. Cut identity the body already carries.
5. In-file step is the primary tier: what the agent does, in order.
6. In-file reference is consulted on demand. Often a legitimately flat peer-set (every rule of a review on one rung), which is a fine arrangement, not a smell.
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a writing for agents from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short writing for agents that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
