---
name: plan-payroll
description: >-
  Runs the payroll-confidence chain end to end — forecasts cash across the
  payroll window with cash-flow-snapshot, ranks and drafts overdue-invoice
  reminders with invoice-chase to close any gap, then assembles timesheets,
  flags every anomaly, and stages the run with payroll-prep. On Gusto the run is
  staged for the. Use when the user asks for a plan payroll.
license: Apache-2.0
metadata:
  category: accounting
  subshelf: payables
  tags: plan, payroll, accounting
  added: "2026-12-14"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25
  upstreamPath: small-business/skills/plan-payroll/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Plan payroll

Do this one job: a plan payroll. Adapted from `anthropics/knowledge-work-plugins` at commit `ac1fedc80c31` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. Best for skill: use the visual artifact — this output is one screen that answers "can I make payroll".
3. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a plan payroll from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short plan payroll that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
