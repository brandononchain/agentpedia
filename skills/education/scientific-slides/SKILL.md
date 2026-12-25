---
name: scientific-slides
description: >-
  Outlines a research talk from findings and time limits the user supplies.
  Use when the user asks for a seminar, conference, or defense slide plan, or
  for a check that each slide traces to a result they already have.
license: MIT
metadata:
  category: education
  subshelf: lessons
  tags: scientific, slides, education
  added: "2026-12-25"
  featured: false
  source: import
  author: K-Dense Inc.
  authorUrl: "https://github.com/K-Dense-AI"
  authorKind: organization
  curator: Brandon
  upstream: K-Dense-AI/scientific-agent-skills
  upstreamCommit: e4e38c16181e688f379e7fbe287a9fae882b447d
  upstreamPath: skills/scientific-slides/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 K-Dense Inc.
---

# Scientific slides

Do this one job: a research-talk outline from findings the user supplied. Adapted from `K-Dense-AI/scientific-agent-skills` at commit `e4e38c16181e` (MIT). Copyright (c) 2025 K-Dense Inc.

## Steps

1. Confirm the talk type, the time limit, the audience, and the findings the user supplied. If the findings or the time limit are missing, ask. Do not invent a result, a citation, or a figure.
2. Draft a slide list: title, question, methods the notes name, results the notes report, limitations, and a close. Drop a slide the notes cannot support.
3. For each slide, write one claim and the supplied evidence that backs it. Keep spoken explanation separate from the short on-slide text.
4. Flag a slide that needs a figure the user did not provide. Leave that visual unknown instead of inventing a chart.
5. Check timing against the limit they named. If they gave no pace, mark timing unknown.
6. Validate that every result on a slide appears in the notes, and that no extra citation was added.

## Example

User: 10-minute lab meeting. Finding: 18 students, worksheet group mean 78, control mean 71. No figure file. No citation list.

Agent: The outline has a title, the question, the two means, and a limitation that assignment was not described. The figure slide stays unknown. No extra paper is cited. Timing is a short list sized for 10 minutes, labeled as a plan rather than a measured rehearsal.

## Boundaries

Do not publish the deck, send it, or generate slide images through a vendor API. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent results, citations, or files the user did not provide.
