---
name: feature-plan-from-columns
description: >-
  Plans model features from columns and labels the user names. Use when the user
  asks which features to try from a stated table.
license: Apache-2.0
metadata:
  category: data-science-ml
  subshelf: features
  tags: feature, plan, from, data-science-ml
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Feature plan from columns

Plans model features from columns and labels the user names.

## Steps

1. List columns and the label they named.
2. Propose transforms only they asked for or that are mechanical (one-hot of a stated categorical).
3. Flag leakage risks when a column could only exist after the label time they described.
4. Do not invent a feature from absent data.
5. End with plan ready or gaps.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Columns: age, city, signup_at, churned_at, churned. Label churned. Predict at signup_at.

Agent: Candidates: age, city (one-hot). Leakage: churned_at after label time — exclude. Plan ready.

## Boundaries

Do not train a model or claim feature importance without a run.
