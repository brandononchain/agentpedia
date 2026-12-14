---
name: eval-writeup-from-metrics
description: >-
  Writes an evaluation summary from metrics and slices the user supplies. Use
  when the user asks whether a model meets a stated bar.
license: Apache-2.0
metadata:
  category: data-science-ml
  subshelf: evaluation
  tags: eval, writeup, from, data-science-ml
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Eval writeup from metrics

Writes an evaluation summary from metrics and slices the user supplies.

## Steps

1. Restate the success bar they set.
2. Compare overall and slice metrics they provided.
3. Say pass or fail only against that bar.
4. Leave unmeasured slices unknown.
5. End with pass, fail, or insufficient metrics.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Bar: val AUROC ≥ 0.75. Overall 0.71. Slice city=A 0.80. No other slices.

Agent: Overall 0.71 fails bar 0.75. Slice A 0.80. Other slices unknown. Fail overall.

## Boundaries

Do not ship a model or invent a confidence interval.
