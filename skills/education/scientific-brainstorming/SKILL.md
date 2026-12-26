---
name: scientific-brainstorming
description: >-
  Lists candidate research directions from notes the user supplies, with
  assumptions and rivals kept visible. Use when the user asks to brainstorm
  early study ideas, compare directions, or park a direction that the notes
  cannot yet test.
license: MIT
metadata:
  category: education
  subshelf: lessons
  tags: scientific, brainstorming, education
  added: "2026-12-25"
  featured: false
  source: import
  author: K-Dense Inc.
  authorUrl: "https://github.com/K-Dense-AI"
  authorKind: organization
  curator: Brandon
  upstream: K-Dense-AI/scientific-agent-skills
  upstreamCommit: e4e38c16181e688f379e7fbe287a9fae882b447d
  upstreamPath: skills/scientific-brainstorming/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 K-Dense Inc.
---

# Scientific brainstorming

Do this one job: candidate research directions from notes the user supplied. Adapted from `K-Dense-AI/scientific-agent-skills` at commit `e4e38c16181e` (MIT). Copyright (c) 2025 K-Dense Inc.

Every direction is a proposal, not a finding.

## Steps

1. Confirm the question, the notes, and any constraints the user named. If the question is missing, ask. Do not invent a paper, a dataset, or a result.
2. Write the observation or goal in the user's words. Keep ideation separate from evidence: a new idea is not support.
3. List several candidate directions that the notes can actually host. For each, name the assumption it needs and one rival explanation or obstacle.
4. Mark a direction parked when the notes lack a measure, access, or ethics clearance the user did not supply. Do not rank a winner.
5. Hand off study design, ethics review, and clinical questions. Do not turn a brainstorm into a protocol or a diagnosis.
6. Validate that every direction traces to the notes, that assumptions stay labeled, and that no candidate is stated as a finding.

## Example

User: Goal: understand why two seminar sections scored differently on the same quiz. Notes: section A met in the morning, section B after lunch. No attendance list. No ethics approval mentioned.

Agent: Two candidate directions: time of day, and unmeasured attendance. Both stay proposals. Attendance and ethics clearance stay unknown. No section is declared the cause.

## Boundaries

Do not submit a proposal, email a collaborator, or fetch a paper the user did not provide. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent citations, findings, or files the user did not provide. It does not diagnose or give operational pathogen or toxin advice.
