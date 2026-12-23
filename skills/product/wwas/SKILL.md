---
name: wwas
description: >-
  Writes product backlog items in Why-What-Acceptance form from a feature the
  user describes. Use when the user asks for WWA items, structured backlog
  items, or acceptance notes that stay independent and testable.
license: MIT
metadata:
  category: product
  subshelf: specs
  tags: wwas, product
  added: "2026-12-23"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-execution/skills/wwas/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Why-What-Acceptance items

Do this one job: Why-What-Acceptance backlog items from a feature the user described. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn.

## Steps

1. Confirm the product, the feature, and any design link or assumption the user supplied. If the feature is missing, ask. Do not invent a user, a metric, or a design URL.
2. Split the work into items that can ship independently. If the user described one slice, write one item and say a second was not requested.
3. For each item, write Why in one or two sentences from the goal the user stated. If no goal was stated, mark Why unknown.
4. Write What as a short description of the outcome. Link a design only when the user supplied the link.
5. Write acceptance checks that a person can observe. Do not add a detailed spec, a date, or a story-point estimate the user did not give.
6. Validate that every item traces to the feature, that acceptance is testable, and that no invented metric appears.

## Example

User: Product: budget app. Feature: a weekly spending tracker against a budget the user set. Goal: people see overspend before the week ends. No design link.

Agent: One WWA item. Why uses the stated goal. What describes the weekly tracker. Acceptance: the tracker shows week-to-date spend against the budget the user set. Design link stays blank.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
