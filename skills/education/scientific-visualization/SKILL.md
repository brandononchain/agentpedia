---
name: scientific-visualization
description: >-
  Plans a scientific figure from data notes the user supplies, without hiding
  missing values or inventing points. Use when the user asks which chart fits
  the variables they named, how to show uncertainty, or whether a draft figure
  exaggerates a claim.
license: MIT
metadata:
  category: education
  subshelf: lessons
  tags: scientific, visualization, education
  added: "2026-12-25"
  featured: false
  source: import
  author: K-Dense Inc.
  authorUrl: "https://github.com/K-Dense-AI"
  authorKind: organization
  curator: Brandon
  upstream: K-Dense-AI/scientific-agent-skills
  upstreamCommit: e4e38c16181e688f379e7fbe287a9fae882b447d
  upstreamPath: skills/scientific-visualization/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 K-Dense Inc.
---

# Scientific visualization

Do this one job: a figure plan from data notes the user supplied. Adapted from `K-Dense-AI/scientific-agent-skills` at commit `e4e38c16181e` (MIT). Copyright (c) 2025 K-Dense Inc.

## Steps

1. Confirm the variables, units, sample notes, and destination the user supplied. If the variables or the values are missing, ask. Do not invent a point, a mean, or a journal rule.
2. Name the comparison the figure must show. Choose a chart that matches those variables, such as a point plot for groups or a line only when the notes describe an ordered series.
3. State how missing values, exclusions, and uncertainty will appear. Do not connect missing observations or drop a point the user did not exclude.
4. Write axis labels, units, and a text alternative from the notes. Keep color from being the only way to tell groups apart.
5. Flag a draft the user pasted if an axis, dual scale, or omitted point would exaggerate the claim. Do not claim journal compliance unless they supplied the rule.
6. Validate that every plotted value traces to the notes, and that gaps stay labeled unknown.

## Example

User: Two groups, n=18 and n=17, means 78 and 71. No uncertainty. Destination: a lab-meeting slide. No journal.

Agent: The plan is a two-group point or bar chart with the supplied means and n. Uncertainty stays unknown and is not drawn as a zero-width interval. No journal rule is claimed.

## Boundaries

Do not publish the figure, send it, or alter the user's data file. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent values, journal rules, or files the user did not provide.
