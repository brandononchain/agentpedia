---
name: hypothesis-generation
description: >-
  Turns an observation the user supplies into candidate hypotheses, rival
  explanations, and discriminating predictions. Use when the user asks for a
  testable research question, a hypothesis set, or a check that a claim stays
  inside the evidence.
license: MIT
metadata:
  category: education
  subshelf: lessons
  tags: hypothesis, generation, education
  added: "2026-12-25"
  featured: false
  source: import
  author: K-Dense Inc.
  authorUrl: "https://github.com/K-Dense-AI"
  authorKind: organization
  curator: Brandon
  upstream: K-Dense-AI/scientific-agent-skills
  upstreamCommit: e4e38c16181e688f379e7fbe287a9fae882b447d
  upstreamPath: skills/hypothesis-generation/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 K-Dense Inc.
---

# Hypothesis generation

Do this one job: candidate hypotheses and rival explanations from an observation the user supplied. Adapted from `K-Dense-AI/scientific-agent-skills` at commit `e4e38c16181e` (MIT). Copyright (c) 2025 K-Dense Inc.

A hypothesis is a proposal to challenge. It is not a finding, a diagnosis, or a recommendation.

## Steps

1. Confirm the observation, the system or population, and any notes the user already has. If the observation is missing, ask. Do not invent a measurement, a dataset, or a citation.
2. Freeze the observation in the user's words: what was noticed, the unit, the time, and the uncertainty they stated. Use "observed" or "associated" unless they supplied a causal design.
3. Draft one research question the observation can support. If they started from a method, ask what unresolved pattern that method could speak to. Mark novelty unknown unless they supplied a documented search.
4. List candidate hypotheses from different classes when they are plausible: a proposed mechanism, a measurement artifact, confounding, selection, reverse causation, or chance. Keep every candidate labeled as a candidate. Do not rank or accept one.
5. For each candidate, write one discriminating prediction and one result that would count against it, using only measures the user named. Name at least one rival the same observation could also fit.
6. Validate that every observation, measure, and prediction traces to the notes, that no candidate is stated as a fact, and that gaps stay labeled unknown.

## Example

User: Observation: two greenhouse benches of the same seed lot differed in seedling height after 10 days. Bench A was nearer the heater. No height table yet. Draft claim: "Heat caused the difference."

Agent: The observation is a height difference between benches, not a measured heat effect. Candidates include a heater gradient, watering differences, and chance. The causal claim stays above the evidence. A missing height table stays unknown.

## Boundaries

Do not submit a protocol, email a reviewer, or fetch a paper the user did not provide. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent citations, findings, or files the user did not provide. It does not diagnose, prescribe, or give operational pathogen or toxin advice.
