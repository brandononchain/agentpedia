---
name: debugging-and-error-recovery
description: >-
  Names one cause to test for a failure the user can reproduce, then the
  smallest change and the check that should pass. Use when a test fails, a
  build breaks, or behavior no longer matches what the user expected.
license: MIT
metadata:
  category: dev-tools
  subshelf: incidents
  tags: debugging, error, recovery, dev
  added: "2026-12-15"
  featured: false
  source: import
  author: Addy Osmani
  authorUrl: "https://github.com/addyosmani"
  authorKind: person
  curator: Brandon
  upstream: addyosmani/agent-skills
  upstreamCommit: 57d90c8b288b6d87787e6451f24af6e095ef4488
  upstreamPath: skills/debugging-and-error-recovery/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Addy Osmani
---

# Debugging and error recovery

Do this one job: find one cause and the smallest fix. Adapted from `addyosmani/agent-skills` at commit `57d90c8b288b` (MIT). Copyright (c) 2025 Addy Osmani.

## Steps

1. Restate the failure in the user's words, including the command, test, or request that showed it and the last change they named. If there is no reproduction, ask for the smallest one. Do not guess a cause from the error name alone.
2. Name one cause the reproduction can distinguish, and the observation that would rule that cause out.
3. Propose the smallest change that addresses that cause. Leave unrelated code alone.
4. State the check: the same reproduction should pass, plus one neighboring case the user already has that should still pass.
5. Validate that the cause, the change, and the check all refer to the failure the user supplied. Do not claim the bug is fixed until that check has been run.

## Example

User: `test_retry` failed after the timeout went from 2s to 0. Expected "called twice", got "called once". Neighboring test: `test_no_retry` still passes.

Agent: Cause to test: the new timeout fires before the second attempt. Smallest change: restore a timeout above the second attempt, only in that helper. Check: `test_retry` returns "called twice", and `test_no_retry` still passes. Not fixed until those two runs are done.

## Boundaries

Do not rewrite the module, disable the test, or widen a timeout everywhere. Show the cause and the check, and wait. Do not install packages or phone a vendor.
