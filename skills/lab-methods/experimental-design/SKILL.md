---
name: experimental-design
description: >-
  Drafts a study design from the question, units, and factors the user stated,
  including randomization and blocking. Use when the user asks how to assign
  samples to groups or how to plan a comparison before data is collected.
license: MIT
metadata:
  category: lab-methods
  subshelf: protocols
  tags: experimental, design, lab
  added: "2026-12-23"
  featured: false
  source: import
  author: K-Dense Inc.
  authorUrl: "https://github.com/K-Dense-AI"
  authorKind: organization
  curator: Brandon
  upstream: K-Dense-AI/scientific-agent-skills
  upstreamCommit: e4e38c16181e688f379e7fbe287a9fae882b447d
  upstreamPath: skills/experimental-design/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 K-Dense Inc.
---

# Experimental design

Do this one job: a study design from the question and units the user stated. Adapted from `K-Dense-AI/scientific-agent-skills` at commit `e4e38c16181e` (MIT). Copyright (c) 2025 K-Dense Inc.

## Steps

1. Confirm the question, the experimental unit, the response, and the factors the user named. If the unit or the question is missing, ask. Do not invent a sample size or a treatment.
2. Name what is randomized and what is held constant. If the user did not say how units are assigned, mark the assignment unknown.
3. List nuisance factors the user named, such as batch, day, or operator, and say whether blocking was requested. Do not add a blocking factor they did not mention.
4. Propose a design that matches those facts: simple comparison, blocked, factorial, or repeated measures. Say why that design fits. Do not claim a causal result.
5. Flag pseudoreplication when the notes treat repeated measures on one unit as independent replicates.
6. Leave sample size blank unless the user supplied n or asked for a separate power calculation. Do not install packages or run a design script.
7. Validate that every factor, unit, and n traces to the user, and that gaps stay labeled unknown.

## Example

User: Question: does fertilizer A change seedling height versus none? Unit: one tray. Factor: fertilizer. Nuisance: greenhouse bench. n not decided. 12 trays available.

Agent: Design: blocked comparison by bench, tray as the unit. Randomize fertilizer within bench. n stays undecided. No height result is claimed.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent sample sizes, treatments, or files the user did not provide. It does not authorize a live experiment.
