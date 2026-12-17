---
name: metrics-dashboard
description: >-
  Lays out a metrics dashboard from the metrics, sources, and targets the user
  already named. Use when the user asks for a product metrics dashboard or a
  KPI layout. It does not invent a number or a target.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: metrics, dashboard, product
  added: "2026-12-14"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-product-discovery/skills/metrics-dashboard/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Metrics dashboard

Do this one job: a dashboard layout for metrics the user already tracks. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the product and each metric the user named, with its definition if they gave one. If they named no metric, ask. Do not add a metric.
2. Place each named metric in one layer they assign, or leave the layer blank: one north-star line, input metrics, health metrics, or business metrics. A metric they did not assign stays in an unassigned list.
3. For each metric, copy the data source, the chart type, the target, and the alert threshold only when the user wrote them. Leave the cell blank otherwise.
4. Add a review cadence (daily, weekly, monthly) only for a metric they attached one to. Do not invent a current value or a percent change.
5. Validate that every filled cell traces to the user, and that a blank cell stays blank.

## Example

User: North star is weekly tasks completed, source is the app database, no target. Health is error rate, no source and no target. They did not name revenue.

Agent: North star has the name and the source. Its target is blank. Health has the name only. No business metric is added, and no current value is written.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
