---
name: idea-refine
description: >-
  Refines a vague idea into a one-page concept with a problem statement,
  assumptions, and a not-doing list. Use when the user asks to ideate, refine an
  idea, or stress-test a plan before a spec exists.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: idea, refine, product
  added: "2026-12-22"
  featured: false
  source: import
  author: Addy Osmani
  authorUrl: "https://github.com/addyosmani"
  authorKind: person
  curator: Brandon
  upstream: addyosmani/agent-skills
  upstreamCommit: 6d9652ef3c1d10676d2bd61284e66c86cd3c6b41
  upstreamPath: skills/idea-refine/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Addy Osmani
---

# Idea refine

Do this one job: a one-page refinement of an idea the user stated. Adapted from `addyosmani/agent-skills` at commit `6d9652ef3c1d` (MIT). Copyright (c) 2025 Addy Osmani.

## Steps

1. Confirm the raw idea, the intended user, and the constraint the user already named. If the idea or the user is missing, ask. Do not invent a market, a metric, or a competitor.
2. Restate the idea as one "How might we" problem in the user's words.
3. Ask at most five sharpening questions: who it is for, what success looks like, the real constraints, what was tried, and why now. Wait for answers that are still missing.
4. Offer five to eight variations only after those answers exist. Cluster the ones the user keeps into two or three directions. Push back when a direction has no user or no constraint.
5. Write the one-pager: problem, recommended direction, assumptions to validate, MVP scope, not-doing list, and open questions. Mark every unknown.
6. Show the page and wait. Do not start a spec or an implementation in this skill.
7. Validate that every claim traces to the user, and that the not-doing list is present.

## Example

User: Help me refine an idea: a weekly digest of Agentpedia drops for people who already star the repo. I have not picked a channel. Constraint: no new account system.

Agent: A one-pager that keeps the star-gazer audience and the no-new-account constraint. Channel stays unknown. The not-doing list includes a new login. No send is drafted.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
