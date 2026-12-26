---
name: scientific-critical-thinking
description: >-
  Appraises a scientific claim against evidence the user supplies, including
  design gaps, confounders, and missing uncertainty. Use when the user asks
  whether a result supports a claim, which bias is visible in the notes, or
  what remains unknown.
license: MIT
metadata:
  category: education
  subshelf: assessment
  tags: scientific, critical, thinking, education
  added: "2026-12-25"
  featured: false
  source: import
  author: K-Dense Inc.
  authorUrl: "https://github.com/K-Dense-AI"
  authorKind: organization
  curator: Brandon
  upstream: K-Dense-AI/scientific-agent-skills
  upstreamCommit: e4e38c16181e688f379e7fbe287a9fae882b447d
  upstreamPath: skills/scientific-critical-thinking/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 K-Dense Inc.
---

# Scientific critical thinking

Do this one job: an appraisal of a scientific claim from evidence the user supplied. Adapted from `K-Dense-AI/scientific-agent-skills` at commit `e4e38c16181e` (MIT). Copyright (c) 2025 K-Dense Inc.

A journal-style confidential review belongs with the peer-review skill when that is the job. This skill checks whether the supplied notes support the claim.

## Steps

1. Confirm the claim, the result, and the methods notes the user supplied. If the claim or the result is missing, ask. Do not invent a statistic, a citation, or a sample size.
2. Restate the claim type: descriptive, associational, predictive, or causal. Keep causal language only when the notes describe a design that can support it.
3. Extract the numerical result, the denominator, and any uncertainty the notes actually report. Mark a missing interval or comparator unknown.
4. Name design issues the notes themselves show: selection, confounding, measurement, attrition, or multiplicity. Do not infer a flaw the text does not show.
5. End with what the notes support, what they do not support, and which missing item would change the appraisal.
6. Validate that every quoted number appears in the paste, and that no claim is graded beyond the supplied evidence.

## Example

User: Claim: the new worksheet raised quiz scores. Notes: section A used the worksheet and scored 78; section B did not and scored 71. No random assignment. No uncertainty interval.

Agent: The notes show a 7-point difference between sections. They do not show random assignment or an uncertainty interval. The causal claim stays unsupported. The appraisal lists those gaps.

## Boundaries

Do not publish the appraisal, send it, or fetch a paper the user did not provide. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent results, citations, or files the user did not provide. It does not diagnose or give clinical advice.
