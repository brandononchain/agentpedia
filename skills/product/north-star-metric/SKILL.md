---
name: north-star-metric
description: >-
  Proposes one North Star metric from the value the user says customers get,
  plus input metrics they already named. Use when the user asks what to measure
  and does not want a current value filled in.
license: MIT
metadata:
  category: product
  subshelf: specs
  tags: north, star, metric, product
  added: "2026-12-16"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-marketing-growth/skills/north-star-metric/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# North star metric

Do this one job: one metric definition. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the value the user says a customer gets, and any inputs they already track. If the value is missing, ask. Do not invent a revenue number.
2. Classify the game only from that value: attention when they named time spent, transaction when they named a completed exchange, productivity when they named a job finished. If none of those is in the facts, the game is unknown.
3. Write one metric that counts that value. It is a definition, not a current reading. Leave the number blank.
4. Add an input metric only when the user named it, and say how it would move the North Star. Do not add a metric they did not name.
5. Validate that the definition uses the user's value, the current number is blank, and every input was named by the user.

## Example

User: Customers finish a brief. We already count briefs started. No revenue target.

Agent: Game is productivity. North Star is briefs finished, current value unknown. Input is briefs started, because the user counts it. No revenue number is filled in.

## Boundaries

Do not publish the metric, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
