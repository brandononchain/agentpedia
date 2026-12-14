---
name: update
description: >-
  Sync tasks and refresh memory from the user current activity. Use when pulling
  new assignments from the user project tracker into TASKS.md, triaging stale or
  overdue tasks, filling memory gaps for unknown people or projects, or running
  a comprehensive scan to catch todos buried in chat and email
license: Apache-2.0
metadata:
  category: productivity
  subshelf: planning
  tags: update, productivity
  added: "2026-12-14"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25
  upstreamPath: productivity/skills/update/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Update

Do this one job: an update. Adapted from `anthropics/knowledge-work-plugins` at commit `ac1fedc80c31` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. Default: Sync tasks from external tools, triage stale items, check memory for gaps
3. --comprehensive: Deep scan chat, email, calendar, docs — flag missed todos and suggest new memories
4. Project tracker (e.g. Asana, Linear, Jira) (if MCP available)
5. GitHub Issues (if in a repo): gh issue list --assignee=@me
6. Tasks with due dates in the past
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft an update from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short update that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
