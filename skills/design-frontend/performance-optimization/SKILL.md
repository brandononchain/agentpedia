---
name: performance-optimization
description: >-
  Turns performance measurements the user supplies into a short bottleneck
  note and a check that would show a later change helped. Use when the user
  asks why a page or query is slow, how to read a supplied timing, or what to
  measure next. It does not invent a Core Web Vitals score.
license: MIT
metadata:
  category: design-frontend
  subshelf: review
  tags: performance, optimization, design
  added: "2026-12-28"
  featured: false
  source: import
  author: Addy Osmani
  authorUrl: "https://github.com/addyosmani"
  authorKind: person
  curator: Brandon
  upstream: addyosmani/agent-skills
  upstreamCommit: 702dac3bb2282d8c88c003acb15070e21331cd08
  upstreamPath: skills/performance-optimization/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Addy Osmani
---

# Performance optimization

Do this one job: a bottleneck note from measurements the user supplied. Adapted from `addyosmani/agent-skills` at commit `702dac3bb228` (MIT). Copyright (c) 2025 Addy Osmani.

A score the user did not paste stays unknown. This skill does not run a profiler.

## Steps

1. Confirm the measurements, the page or query, and the budget the user supplied. If no measurement is present, ask. Do not invent a Lighthouse score, a query time, or a device.
2. Copy each measurement with its unit and the condition the notes name: lab run, field data, or a single query log. Keep lab and field numbers separate.
3. Name the bottleneck the measurements actually show: a long main-thread task, a large transfer, an N+1 query pattern, or an unbounded list. If the notes do not show the cause, say the cause is unknown.
4. Propose one change that addresses that named bottleneck, and the same measurement that would show whether it helped. Do not promise a ranking or a conversion lift.
5. If the user supplied a budget, compare the pasted number with that budget. If no budget was supplied, do not invent one.
6. Validate that every number in the note appears in the paste, and that no Core Web Vitals figure was added. Show the note and wait.

## Example

User: Lab LCP 4.1 s on the product page. Budget 2.5 s. Trace shows a 1.8 s hero image download. Field data: not supplied.

Agent: Lab LCP is 4.1 s against the 2.5 s budget. The paste names the hero image download as 1.8 s. Field LCP stays unknown. The check after a change is the same lab LCP measurement.

## Boundaries

Do not install a profiler, fetch a live page, or invent a metric. Show the note and wait. This skill does not claim a fix worked without a new measurement.
