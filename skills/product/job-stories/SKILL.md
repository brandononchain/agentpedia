---
name: job-stories
description: >-
  Writes job stories for one feature, each with a situation, a motivation, an
  outcome, and acceptance criteria. Use when the user asks for job stories or
  JTBD backlog items.
license: MIT
metadata:
  category: product
  subshelf: specs
  tags: job, stories, product
  added: "2026-12-07"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-execution/skills/job-stories/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Job stories

Do this one job: job stories for one feature. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the product, the one feature, and the situations the user described. If a situation is missing, ask. Do not invent a second feature.
2. Write each story as a title plus one sentence: when the situation happens, the user wants the motivation, so the user can reach the outcome. Keep the job, not a job title, at the center.
3. Add acceptance criteria that a tester could check. Use only outcomes the user named. If a design link was not given, write "design not supplied".
4. Keep each story about one situation. Leave an edge case unknown when the user did not describe it.
5. Validate that every criterion traces to the feature. Label anything else unknown.

## Example

User: The product is a weekly snack budget. The feature is a spending summary. Situation: preparing the week's allowance. The user wants the total spent so far so the weekend is not short. No design file.

Agent: One story titled "See the week before it runs out." The sentence names that situation, the motivation, and the outcome. Criteria cover a total, an update after a new expense, and the remaining amount. Design is "design not supplied". No second feature is added.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
