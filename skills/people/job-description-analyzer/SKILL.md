---
name: job-description-analyzer
description: >-
  Splits a job posting the user pasted into must-have and nice-to-have
  requirements, then marks each one against experience they also pasted. Use
  when the user asks whether a posting matches their background. It does not
  invent a match percent and it does not apply.
license: MIT
metadata:
  category: people
  subshelf: roles
  tags: job, description, analyzer, people
  added: "2026-12-18"
  featured: false
  source: import
  author: Resume Skills
  authorUrl: "https://github.com/Paramchoudhary"
  authorKind: person
  curator: Brandon
  upstream: Paramchoudhary/ResumeSkills
  upstreamCommit: 74ae19e7c62b0516d1c298328e5544976c12da5d
  upstreamPath: skills/job-description-analyzer/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Resume Skills
---

# Job description analyzer

Read the posting. Mark each requirement met, not met, or unknown from the experience the user pasted. Do not invent a score.

Adapted from `Paramchoudhary/ResumeSkills` at commit `74ae19e7c62b` (MIT). Copyright (c) 2026 Resume Skills.

## Steps

1. Confirm the job posting and the experience notes. If either is missing, ask. Do not look the company up and do not add a requirement the posting did not state.
2. Split requirements into must-have and nice-to-have only when the posting uses those words or an equivalent the user confirmed. Otherwise list them as stated and leave the split unknown.
3. For each requirement, mark met or not met only when the experience notes state the evidence. Copy that evidence in the user's words.
4. Mark unknown when the notes never mention the requirement. Do not infer a skill from a job title. Do not compute a match percent unless the user supplied the formula and every input.
5. Validate that every met or not-met mark quotes the notes, and that a requirement with no evidence stays unknown.

## Example

User: Posting: must have SQL; Python is nice to have. Experience: wrote SQL reports for two years. Python is not mentioned.

Agent: SQL is met. Evidence: wrote SQL reports for two years. Python is unknown. No match percent. The company is not looked up.

## Boundaries

Do not apply to the job, email a recruiter, or invent a qualification. Show the draft and wait.
