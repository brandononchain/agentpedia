---
name: training-run-note
description: >-
  Writes a training run note from config and metrics the user already measured.
  Use when the user asks to record a training experiment.
license: Apache-2.0
metadata:
  category: data-science-ml
  subshelf: training
  tags: training, run, note, data-science-ml
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Training run note

Writes a training run note from config and metrics the user already measured.

## Steps

1. Copy model, data snapshot, and hyperparameters they stated.
2. Record metrics only from values they measured.
3. Note seeds and hardware if supplied.
4. Do not invent a better score.
5. End with note complete or incomplete.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Model logistic regression, C=1.0, data snap 2026-11-01, val AUROC 0.71, seed 7.

Agent: logistic regression C=1.0 / snap 2026-11-01 / val AUROC 0.71 / seed 7. Note complete.

## Boundaries

Do not deploy a model or overwrite a tracked run.
