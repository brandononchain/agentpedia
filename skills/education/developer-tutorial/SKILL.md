---
name: developer-tutorial
description: >-
  Writes one developer tutorial that teaches a single skill, with checkpoints
  a learner can resume from. Use when the user asks for a build-along tutorial
  or an audit of a tutorial they already have. It is not a quickstart and it
  is not an API reference.
license: MIT
metadata:
  category: education
  subshelf: lessons
  tags: developer, tutorial, education
  added: "2026-12-01"
  featured: false
  source: import
  author: Samuel Berthe
  authorUrl: "https://github.com/samber"
  authorKind: person
  curator: Brandon
  upstream: samber/developer-relations-skills
  upstreamCommit: c3a1b6912791539567727723baf626b4fec5ac7a
  upstreamPath: skills/developer-tutorial/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Samuel Berthe
---

# Developer tutorial

Do this one job: a developer tutorial. Adapted from `samber/developer-relations-skills` at commit `c3a1b6912791` (MIT). Copyright (c) 2026 Samuel Berthe

## Steps

1. Confirm who the learner is, what they cannot do yet, and the small thing they will build. Ask when any of those is missing. Do not turn the piece into a product tour.
2. State the last checkpoint first: the action the learner can do with no help when the tutorial ends.
3. Order the steps so each one adds one concept and reuses the rest. Name that concept on the step.
4. Every few steps, add a checkpoint the learner can see, such as a file, a response, or a screen, and say how to resume from it.
5. End with one small variation that uses the same concept without copying the tutorial's wording.
6. When the user asked for an audit, list where the current tutorial skips a checkpoint or teaches two concepts at once. Ask for notes from a cold run instead of inventing where people quit.
7. Validate the draft against that list: one concept per step, and every fact traces to the user.

## Example

User: Teach a backend engineer to add one retry to an HTTP call. They will build a function that retries a 503 three times. They already know how to send the call.

Agent: The last checkpoint is a function that retries a 503 three times and then raises. Step 1 adds the loop and nothing else. A checkpoint prints the attempt number. The ending variation retries on 429 instead, with no new sample to copy. The reply is a tutorial, not a quickstart.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
