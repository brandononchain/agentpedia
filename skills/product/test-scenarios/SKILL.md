---
name: test-scenarios
description: >-
  Writes acceptance scenarios from one user story the user supplies, each with
  a starting state, steps, and an observable result. Use when the user asks for
  test scenarios or acceptance tests for a story. It does not invent a behavior
  the story does not state.
license: MIT
metadata:
  category: product
  subshelf: specs
  tags: test, scenarios, product
  added: "2026-12-14"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-execution/skills/test-scenarios/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Test scenarios

Do this one job: scenarios a person could run against one story. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the story title, the acceptance criteria, and the role the user named. If the criteria are missing, ask. Do not invent a feature.
2. Write one scenario per criterion. Each scenario names the starting state, the role, the steps, and the observable result. The result must be a phrase or a state the criterion already states.
3. Add an edge scenario only when the story names an invalid input or a boundary. Otherwise say no edge was stated.
4. Do not add a timing target, a sample catalog, or a second product the story did not mention.
5. Validate that every expected result quotes or restates a criterion, and that a missing starting state is labeled unknown.

## Example

User: Story is "show recently viewed items." Criterion: the current item is not in the list. Role is shopper. No timing requirement.

Agent: One scenario. Starting state is unknown, because they did not say how many prior items exist. The expected result is that the current item is absent from the list. No two-second load target is added.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
