---
name: user-segmentation
description: >-
  Groups users from feedback the user supplies by behavior, job, and unmet
  need. Use when the user asks for user segments from interviews, tickets, or
  survey notes, and wants the groups kept distinct and traceable.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: user, segmentation, product
  added: "2026-12-24"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-market-research/skills/user-segmentation/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# User segmentation

Do this one job: user segments from feedback the user supplied. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn.

## Steps

1. Confirm the product and the feedback the user pasted: interviews, tickets, survey answers, or usage notes. If no feedback is present, ask. Do not invent a user, a quote, or a usage log.
2. Extract behaviors, jobs, and pains that the notes actually show. Mark a missing motive unknown.
3. Group the notes into distinct segments. Prefer three or more when the notes support that many. If the notes only support one or two groups, say so and do not invent a third.
4. For each segment, write the behavior, the job, the pain, and one quote copied from the notes. Leave segment size unknown unless the user supplied a count.
5. Note a gap: a behavior the product does not serve, or a group the notes under-represent. Do not pick a beachhead unless asked.
6. Validate that every quote appears in the paste, that segments do not share the same job without a stated difference, and that no invented percentage appears.

## Example

User: Product: a budget app. Notes: "I check spend every Sunday." "I only open it when a bill is due." "I export CSVs for my accountant." No counts.

Agent: Three segments from those notes: weekly reviewers, due-date checkers, and export users. Each quote is copied. Segment size stays unknown. No beachhead is chosen.

## Boundaries

Do not publish the result, send it, or contact a user. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, quotes, or files the user did not provide.
