---
name: prd-alirezarezvani
description: >-
  Drafts a PRD only after the problem, the user, and the success metric are
  stated, and refuses to fill those gaps with invented evidence. Use when the
  user asks for a gated PRD, an evidence-first requirements draft, or a check
  that a feature request is ready to specify.
license: MIT
metadata:
  category: product
  subshelf: specs
  tags: prd, evidence, product
  added: "2026-12-28"
  featured: false
  source: import
  author: Alireza Rezvani
  authorUrl: "https://github.com/alirezarezvani"
  authorKind: person
  curator: Brandon
  upstream: alirezarezvani/claude-skills
  upstreamCommit: 40b19f35dbeb989f87fae219f700cbc7af635a61
  upstreamPath: .gemini/skills/prd/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Alireza Rezvani
---

# Evidence-gated PRD

Do this one job: a PRD draft that waits for stated evidence. Adapted from `alirezarezvani/claude-skills` at commit `40b19f35dbeb` (MIT). Copyright (c) 2025 Alireza Rezvani.

A missing problem, user, or metric is a stop, not a prompt to invent a customer quote.

## Steps

1. Confirm the feature or problem in the user's words. If that statement is missing, ask. Do not invent a user, a ticket, or a metric.
2. Ask for, or extract from the notes, the problem and the evidence that it exists. "Leadership wants it" is not evidence. If evidence is missing, stop and list that gap.
3. Ask for, or extract, the specific user: segment, role, and how often the pain shows up. "Everyone" is not a user.
4. Ask for, or extract, one success metric: the number, the direction, and where it is measured. If the metric is missing, stop.
5. Record alternatives the user named, and non-goals for the first version. Leave a blank when they did not say.
6. Only after problem, user, and metric are present, draft a short PRD with those fields, the alternatives, and the non-goals. Validate that every quote, count, and metric traces to the notes, and that no section invents a customer.

## Example

User: Feature: export a weekly digest. Problem: support leads rebuild the same status note every Friday. Evidence: three pasted tickets. User: support lead. Metric: not stated.

Agent: The draft stops. Problem, evidence, and user are present. The success metric is missing, so no PRD is written and no metric is invented.

## Boundaries

Do not file an issue, start implementation, or invent interview quotes. Show the draft or the gap list and wait. This skill does not invent metrics, people, or files the user did not provide.
