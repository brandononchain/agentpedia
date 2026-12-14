---
name: dataset-split-plan
description: >-
  Plans train/validation/test splits from sizes and leakage constraints the user
  states. Use when the user asks how to split a dataset safely.
license: Apache-2.0
metadata:
  category: data-science-ml
  subshelf: evaluation
  tags: dataset, split, plan, data-science-ml
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Dataset split plan

Plans train/validation/test splits from sizes and leakage constraints the user states.

## Steps

1. Record row counts and time fields they named.
2. Choose random vs time-based split from their constraint.
3. Set ratios only as they requested.
4. Call out leakage if a future field would enter training under their scheme.
5. End with plan ready or blocked.

## Example

User: 100k rows with event_time. Need time-based 70/15/15. Label known at event_time.

Agent: Sort by event_time. First 70k train, next 15k val, last 15k test. Label at event_time — OK. Plan ready.

## Boundaries

Do not shuffle production data or delete rows.
