---
name: interview-system-designer
description: >-
  Designs a hiring interview loop, competency list, and scoring rubric for a
  role the user names. Use when the user asks to plan interview rounds, a
  question bank, or interviewer calibration for a job.
license: MIT
metadata:
  category: people
  subshelf: interviews
  tags: interview, system, designer, people
  added: "2026-12-22"
  featured: false
  source: import
  author: Alireza Rezvani
  authorUrl: "https://github.com/alirezarezvani"
  authorKind: person
  curator: Brandon
  upstream: alirezarezvani/claude-skills
  upstreamCommit: 40b19f35dbeb989f87fae219f700cbc7af635a61
  upstreamPath: engineering/skills/interview-system-designer/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Alireza Rezvani
---

# Interview system designer

Do this one job: an interview loop and rubric for a named role. Adapted from `alirezarezvani/claude-skills` at commit `40b19f35dbeb` (MIT). Copyright (c) 2025 Alireza Rezvani.

## Steps

1. Confirm the role, the level, and the competencies the user already named. If the role is missing, ask. Do not invent a title, a level, or a hiring bar.
2. Propose rounds that do not overlap. Each round names its objective, the competency it tests, and a time box only when the user supplied one.
3. Write a short question set per round. Questions ask for past work or a work sample. Do not score a person who was not in the room.
4. Draft a rubric: each score needs evidence the interviewer can write down. Keep the same baseline rubric across comparable roles unless the user asked for a change.
5. List bias controls the user can actually run: structured questions, independent notes before debrief, and a written reason for the bar. Do not invent outcome statistics.
6. Show the loop, the rubric, and the open questions. Wait.
7. Validate that every round traces to a named competency, and that no candidate score appears in the draft.

## Example

User: Design a loop for a mid-level support engineer. Competencies: debugging, written updates, and customer tone. Four interviewers. No time boxes yet.

Agent: Three rounds, one per competency, with two questions each and a rubric that asks for a written example. Time boxes stay unknown. No candidate is scored.

## Boundaries

Do not rank a candidate, invent interview feedback, or publish the loop. Show the draft and wait. Do not install packages or phone a vendor.
