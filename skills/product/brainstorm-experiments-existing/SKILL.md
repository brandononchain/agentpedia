---
name: brainstorm-experiments-existing
description: >-
  Designs a small experiment for an assumption about a product that already
  ships. Use when the user wants to test that assumption with behavior rather
  than opinions. It does not invent a success threshold or a sample size.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: brainstorm, experiments, existing, product
  added: "2026-12-03"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-product-discovery/skills/brainstorm-experiments-existing/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Brainstorm experiments for an existing product

Do this one job: an experiment for a live product. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the product already ships, the assumption to test, and who would encounter the test. If the product does not exist yet, stop and use a new-product pretotype instead.
2. Propose one low-effort test that measures a behavior the user can observe, such as a click, a completed task, or a stub that records intent. Do not use an opinion survey as the proof.
3. Name the assumption, the method, and the metric. Leave the success threshold blank unless the user stated the number. For a test on production, restate the risk the user named and do not add one.
4. Do not schedule the test, pick a date, or claim a sample size the user did not give.
5. Validate the draft against that list: the assumption is the user's, the metric is observable, and every missing number stays unknown.

## Example

User: The changelog page is live. We assume readers open the linked pull request. We can add a stub button. We have no target rate and we will not run this on the paid app.

Agent: Assumption: readers open the pull request. Experiment: a stub on the changelog that records the click, not a survey. Metric: clicks. Success threshold: unknown. The paid app stays out because the user excluded it.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
