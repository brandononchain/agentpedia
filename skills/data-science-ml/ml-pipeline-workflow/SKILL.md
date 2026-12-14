---
name: ml-pipeline-workflow
description: >-
  Build end-to-end MLOps pipelines from data preparation through model training,
  validation, and production deployment. Use when creating ML pipelines,
  implementing MLOps practices, or automating model training and deployment
  workflows
license: MIT
metadata:
  category: data-science-ml
  subshelf: features
  tags: ml, pipeline, workflow, data
  added: "2026-12-14"
  featured: false
  source: import
  author: Seth Hobson
  authorUrl: "https://github.com/wshobson"
  authorKind: person
  curator: Brandon
  upstream: wshobson/agents
  upstreamCommit: 36715e2bc3094d584612ec4cf91d290bfb526ac8
  upstreamPath: plugins/machine-learning-ops/skills/ml-pipeline-workflow/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2024 Seth Hobson
---

# Ml pipeline workflow

Do this one job: a ml pipeline workflow. Adapted from `wshobson/agents` at commit `36715e2bc309` (MIT). Copyright (c) 2024 Seth Hobson

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. Ingest raw data from sources
3. Apply feature transformations
4. Version processed datasets
5. Load versioned training data
6. Track experiments and metrics
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a ml pipeline workflow from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short ml pipeline workflow that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
