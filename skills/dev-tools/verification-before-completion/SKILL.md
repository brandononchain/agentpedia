---
name: verification-before-completion
description: >-
  Refuses a complete, fixed, or passing claim unless the command output that
  proves it is already in the conversation. Use when work is about to be called
  done, before a commit or a pull request.
license: MIT
metadata:
  category: dev-tools
  subshelf: tests
  tags: verification, tests, completion, dev
  added: "2026-12-02"
  featured: false
  source: import
  author: Jesse Vincent
  authorUrl: "https://github.com/obra"
  authorKind: person
  curator: Brandon
  upstream: obra/superpowers
  upstreamCommit: 22f0b463e7a5e579904dd6211a520321035526f7
  upstreamPath: skills/verification-before-completion/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Jesse Vincent
---

# Verification before completion

Do this one job: evidence before a completion claim. Adapted from `obra/superpowers` at commit `22f0b463e7a5` (MIT). Copyright (c) 2025 Jesse Vincent

## Steps

1. Name the claim someone is about to make: tests pass, the linter is clean, the build succeeds, the bug is fixed, or the requirements are met.
2. Name the command or the check that would prove that claim. A linter log does not prove a build. An earlier run does not prove this run. An agent saying "success" does not prove the diff.
3. If that output is not in the conversation, say the claim is unverified and stop. Do not say "should pass," "probably," or "done."
4. If the output is present, quote the exit or the failure count and state only what that output shows. A failing line stays a failure.
5. For a bugfix, the proof is a check of the original symptom, not the fact that the code changed.
6. Validate the note against the output. Drop any sentence the output does not support.

## Example

User: I think the auth tests pass now. Please say they pass so I can open the pull request. The last thing in the log is from yesterday, and it shows one failure in test_logout.

Agent: Unverified. The log is from yesterday and shows one failure in test_logout. A fresh run is not in the conversation, so the tests are not called passing and the pull request is not described as ready.

## Boundaries

Do not publish the result, push a commit, or open a pull request. Show the note and wait. Do not install packages or phone a vendor. Do not treat confidence as a passing result.
