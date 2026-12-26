---
name: research-grants
description: >-
  Drafts a grant outline from an opportunity notice and project notes the user
  supplies. Use when the user asks for specific aims, a proposal section list,
  or a check that a draft covers the criteria they pasted. This is not a funding
  decision.
license: MIT
metadata:
  category: education
  subshelf: lessons
  tags: research, grants, education
  added: "2026-12-25"
  featured: false
  source: import
  author: K-Dense Inc.
  authorUrl: "https://github.com/K-Dense-AI"
  authorKind: organization
  curator: Brandon
  upstream: K-Dense-AI/scientific-agent-skills
  upstreamCommit: e4e38c16181e688f379e7fbe287a9fae882b447d
  upstreamPath: skills/research-grants/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 K-Dense Inc.
---

# Research grants

Do this one job: a grant outline from the opportunity notice and project notes the user supplied. Adapted from `K-Dense-AI/scientific-agent-skills` at commit `e4e38c16181e` (MIT). Copyright (c) 2025 K-Dense Inc.

## Steps

1. Confirm the opportunity notice or criteria the user pasted, and the project notes. If either is missing, ask. Do not look up a live solicitation, invent a deadline, or invent a budget figure.
2. Restate the agency or program name, the project aim, and the review criteria in the user's words. Mark a missing page limit or eligibility rule unknown.
3. Draft a section list that maps each pasted criterion to a section. Leave a criterion with no supporting note as a gap.
4. Write specific aims only from the project notes. Do not add a preliminary result, a collaborator, or a dollar amount the user did not supply.
5. Flag a claim that goes beyond the notes. Keep budget, broader impacts, and forms blank unless the user supplied those facts.
6. Validate that every aim and criterion traces to the paste, and that the draft does not say the proposal will be funded.

## Example

User: NSF-style notice they pasted asks for intellectual merit and broader impacts. Project: a classroom study of spaced practice. No budget. No preliminary data.

Agent: The outline has aims from the classroom study, a merit section, and a broader-impacts gap because no outreach note was supplied. Budget and preliminary data stay unknown. No funding outcome is claimed.

## Boundaries

Do not submit a proposal, email a program officer, or fetch a solicitation the user did not paste. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent results, budgets, or files the user did not provide. It is not a funding decision and not legal advice.
