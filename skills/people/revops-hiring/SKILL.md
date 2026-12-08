---
name: revops-hiring
description: >-
  Drafts a RevOps or Sales Ops hiring packet: the archetype, an outcome
  scorecard, an interview loop, and a 30-60-90 ramp, from the role the user is
  opening. Use when the user asks to hire a RevOps or sales ops person. It does
  not source candidates or post a job.
license: MIT
metadata:
  category: people
  subshelf: roles
  tags: revops, hiring, people
  added: "2026-12-08"
  featured: false
  source: import
  author: Maya-Beth Finotti
  authorUrl: "https://github.com/mbfinotti"
  authorKind: person
  curator: Brandon
  upstream: mbfinotti/revops-skills
  upstreamCommit: 12fd9f5537bbc6c23bff6222bc774685245a110b
  upstreamPath: skills/revops-hiring/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Nativa Labs
---

# RevOps hiring

Do this one job: a hiring packet for a RevOps or Sales Ops role. Adapted from `mbfinotti/revops-skills` at commit `12fd9f5537bb` (MIT). Copyright (c) 2026 Nativa Labs

## Steps

1. Confirm the role, the level, and whether the user wants a systems, analyst, or strategist profile. If they did not choose, ask. Do not open a requisition they did not request.
2. Write a scorecard with at most seven must-haves, weights that sum to 100, and a separate disqualifier list. Nice-to-haves stay bonus points.
3. Draft an interview loop: stage, competency, and one question per competency, scored only against that scorecard.
4. Add one work-sample prompt and a 30-60-90 outline branched on the level the user named.
5. Validate that the packet does not name a real candidate and does not post a job.

## Example

User: First sales-ops hire. Analyst profile. They must reconcile CRM stages to finance. Nice to have: a Salesforce admin cert. Do not write a job post.

Agent: A scorecard whose top must-have is CRM-to-finance reconciliation, weights that sum to 100, the cert as a bonus, one interview question on that reconciliation, a short work sample, and a 30-60-90 for an analyst. No candidate is named and no post is written.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
