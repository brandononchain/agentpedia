---
name: test-driven-development
description: >-
  Plans a red-green-refactor cycle for a feature or bugfix: one failing test,
  the smallest change that would pass it, and the check that proves the failure
  was real. Use when the user asks to implement with tests first, fix a bug with
  a regression test, or review whether a change skipped the failing test.
license: MIT
metadata:
  category: dev-tools
  subshelf: tests
  tags: test, driven, development, dev-tools
  added: "2026-12-22"
  featured: false
  source: import
  author: Jesse Vincent
  authorUrl: "https://github.com/obra"
  authorKind: person
  curator: Brandon
  upstream: obra/superpowers
  upstreamCommit: 522986dabe61efd8bee711a6ffe30df679cf6195
  upstreamPath: skills/test-driven-development/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Jesse Vincent
---

# Test driven development

Do this one job: a red-green-refactor plan for one behavior. Adapted from `obra/superpowers` at commit `522986dabe61` (MIT). Copyright (c) 2025 Jesse Vincent.

## Steps

1. Confirm the behavior, the bug, or the failing case the user named. If the expected result is missing, ask. Do not invent an API the user did not describe.
2. Write one minimal test that names the behavior and would fail while the behavior is missing. Prefer real code over a mock unless the user said a mock is required.
3. State the failure the test should show before any production change. If the test would pass immediately, say so and stop: the test is not covering the missing behavior.
4. Describe the smallest production change that would make that test pass. Do not add a second behavior in the same cycle.
5. After green, list only the cleanup that keeps the same behavior: names, duplication, and helpers. Do not add a new feature in the refactor step.
6. Show the cycle and wait. Do not claim the suite is green unless the user reported that result.
7. Validate that the plan has a failing test first, one behavior, and a check that the failure reason is the missing feature.

## Example

User: Empty email is accepted by submitForm. I want a regression test first. The function returns an object with an error field.

Agent: One test: empty email returns error "Email required". Expected first failure: error is undefined. Smallest change: reject a blank email. No extra fields.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
