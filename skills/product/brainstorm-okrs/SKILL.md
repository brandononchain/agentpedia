---
name: brainstorm-okrs
description: >-
  Drafts team objectives and key results from company goals the user supplies.
  Use when the user asks for quarterly OKRs. A target stays blank unless the
  user stated the number. It does not turn a feature list into a goal.
license: MIT
metadata:
  category: product
  subshelf: roadmaps
  tags: brainstorm, okrs, product
  added: "2026-12-03"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-execution/skills/brainstorm-okrs/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Brainstorm OKRs

Do this one job: a set of team OKRs. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the company goal, the team, and the quarter the user named. Ask when the company goal is missing. Do not invent a strategy.
2. Write one qualitative objective that restates that goal for this team. Do not add a second theme the user did not name.
3. Add up to three key results. Each one names a metric the user already tracks. Leave the target blank when they did not give the number. Do not use "ship a feature" as a key result.
4. Offer a second objective only when the user asked for alternatives. Give the two sets equal weight and say which facts each one uses.
5. Validate the draft against that list: every objective traces to the company goal, every number was supplied by the user, and the gaps stay labeled unknown.

## Example

User: Company goal this quarter is fewer failed checkouts. The payments team owns the card form. We track decline rate. No target yet. One objective is enough.

Agent: Objective: fewer failed checkouts on the card form. Key result: decline rate, target unknown. No second objective. No feature-count goal.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
