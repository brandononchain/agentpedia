---
name: sales-hiring
description: >-
  Drafts an SDR or AE hiring packet: a scorecard, an interview loop, one
  mock-call prompt, and a 30-60-90 outline, from the role the user is opening.
  Use when the user asks to hire a sales rep. It does not source candidates or
  post a job.
license: MIT
metadata:
  category: people
  subshelf: roles
  tags: sales, hiring, people
  added: "2026-12-11"
  featured: false
  source: import
  author: Maya-Beth Finotti
  authorUrl: "https://github.com/mbfinotti"
  authorKind: person
  curator: Brandon
  upstream: mbfinotti/sales-skills
  upstreamCommit: b2ed3628695e523919af440eab77648e16c5eea8
  upstreamPath: skills/sales-hiring/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Nativa Labs
---

# Sales hiring

Do this one job: a hiring packet for an SDR or an AE. Adapted from `mbfinotti/sales-skills` at commit `b2ed3628695e` (MIT). Copyright (c) 2026 Nativa Labs

## Steps

1. Confirm the role (SDR or AE), the segment, and whether the user is the hiring manager. If they are a candidate preparing for an interview, stop. Do not open a requisition they did not request.
2. Write a scorecard with at most seven must-haves, weights that sum to 100, and a separate disqualifier list. Use only outcomes the user named. Do not add a benchmark quota.
3. Draft an interview loop: stage, competency, and one question per competency, scored only against that scorecard. Add one mock-call prompt that uses the offer the user described.
4. Add a 30-60-90 outline branched on the role the user named. Compensation appears only as the range the user already published. Do not design a commission plan.
5. Validate that the packet does not name a real candidate, does not post a job, and does not cite a statistic the user did not supply.

## Example

User: First AE for a developer tool. Must-haves they named: runs a discovery call and writes a mutual action plan. No quota number. They are the hiring manager.

Agent: A scorecard with those two must-haves, weights that sum to 100, one mock call about a discovery, and a 30-60-90 that does not invent a quota. No candidate is named and no job is posted.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide. It does not source candidates.
