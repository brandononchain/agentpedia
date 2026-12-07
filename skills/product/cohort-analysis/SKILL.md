---
name: cohort-analysis
description: >-
  Writes a retention note from a cohort table the user already has. Use when
  the user asks which signup group stayed, which dropped, or how a feature
  spread across cohorts.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: cohort, retention, product
  added: "2026-12-07"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-data-analytics/skills/cohort-analysis/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Cohort analysis

Do this one job: a cohort retention note. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the cohort key, the time column, and the metric columns in the table the user supplied. If the table is missing, ask. Do not invent rows.
2. State the cohort sizes, the date range, and any blank cells. A cohort with no rows stays unknown.
3. Report retention or adoption only as a count or a rate that divides two numbers present in the table. Show the numerator and the denominator.
4. Name at most three patterns that the table supports, such as an early drop in one cohort. A pattern with no supporting cells stays unknown.
5. Suggest a follow-up question the table cannot answer. Do not turn that question into a finding.
6. Validate every rate against the table. Do not draw a chart the cells do not support.

## Example

User: Columns are cohort_month, week_number, and active_users. January has 100 users in week 0 and 40 in week 4. February has 80 in week 0 and a blank week 4.

Agent: January week-4 retention is 40/100. February week 4 is unknown. The note does not claim February churned. One follow-up asks what week 4 should have been.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
