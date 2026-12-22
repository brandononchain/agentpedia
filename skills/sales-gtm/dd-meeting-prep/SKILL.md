---
name: dd-meeting-prep
description: >-
  Prepares a diligence meeting brief: objectives, a prioritized question list,
  and red flags drawn only from notes the user supplied. Use when the user asks
  to prep for a management meeting, an expert call, a customer reference, or a
  diligence session.
license: Apache-2.0
metadata:
  category: sales-gtm
  subshelf: discovery
  tags: dd, meeting, prep, sales-gtm
  added: "2026-12-22"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/financial-services
  upstreamCommit: 18162e3e891fc005e5e44523e392e73a1a202da8
  upstreamPath: plugins/vertical-plugins/private-equity/skills/dd-meeting-prep/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Dd meeting prep

Do this one job: a diligence meeting brief from notes the user supplied. Adapted from `anthropics/financial-services` at commit `18162e3e891f` (Apache-2.0). Copyright Anthropic.

## Steps

1. Confirm the meeting type, the attendees, and the notes already in hand. If the meeting type is missing, ask. Do not invent a company metric, a customer name, or a benchmark.
2. Write the top three objectives as questions the meeting still needs to answer.
3. Draft a prioritized question list, at most 20 questions, grouped by topic. Prefer open questions. Star the must-asks.
4. List red flags only when the notes show an inconsistency, a gap, or a concern the user named. Do not add a red flag from a guess.
5. Benchmarks appear only when the user supplied the figure and its source. Otherwise mark the benchmark unknown.
6. End with follow-up items to request after the meeting. Show the brief and wait.
7. Validate that every question traces to an objective, and that no figure was invented.

## Example

User: Customer reference tomorrow with a buyer at Northwind. Notes: they evaluated two vendors, renewal is in June, and support tickets doubled last quarter. Objective: learn whether they will renew.

Agent: A brief that names Northwind, the June renewal, and the ticket increase, with questions about renewal and the second vendor. No ARR figure, because none was supplied.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
