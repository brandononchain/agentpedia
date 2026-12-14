---
name: close-management
description: >-
  Manage the month-end close process with task sequencing, dependencies, and
  status tracking. Use when planning the close calendar, tracking close
  progress, identifying blockers, or sequencing close activities by day
license: Apache-2.0
metadata:
  category: accounting
  subshelf: payables
  tags: close, management, accounting
  added: "2026-12-14"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25
  upstreamPath: finance/skills/close-management/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Close management

Do this one job: a close management. Adapted from `anthropics/knowledge-work-plugins` at commit `ac1fedc80c31` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. [ ] Send close calendar and deadline reminders to all contributors
3. [ ] Confirm cut-off procedures with AP, AR, payroll, and treasury
4. [ ] Verify all sub-systems are processing normally (ERP, payroll, banking)
5. [ ] Complete preliminary bank reconciliation (all but last-day activity)
6. [ ] Review open purchase orders for potential accrual needs
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a close management from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short close management that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
