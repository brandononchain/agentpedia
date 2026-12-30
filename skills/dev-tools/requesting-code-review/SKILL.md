---
name: requesting-code-review
description: >-
  Drafts a code-review request from the change, the requirement, and the risk
  the user supplies. Use when the user asks how to request a review, what a
  reviewer needs before merge, or for a review brief after a feature or a bug
  fix.
license: MIT
metadata:
  category: dev-tools
  subshelf: review
  tags: requesting, code, review, dev
  added: "2026-12-28"
  featured: false
  source: import
  author: Jesse Vincent
  authorUrl: "https://github.com/obra"
  authorKind: person
  curator: Brandon
  upstream: obra/superpowers
  upstreamCommit: 522986dabe61efd8bee711a6ffe30df679cf6195
  upstreamPath: skills/requesting-code-review/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Jesse Vincent
---

# Requesting code review

Do this one job: a review-request brief from the change the user supplied. Adapted from `obra/superpowers` at commit `522986dabe61` (MIT). Copyright (c) 2025 Jesse Vincent.

The brief asks for a review. It does not perform the review, and it does not merge.

## Steps

1. Confirm the change summary, the requirement, and the files or diff the user supplied. If the change is missing, ask. Do not invent a test result, a ticket, or a reviewer name.
2. Write a short title and a summary of what changed, in the user's words. Keep unrelated refactors out unless the notes mention them.
3. State the requirement the change claims to meet, and the check that would show it. If no check was run, say the check is unknown.
4. List risks the notes actually show: a public API change, a migration, a missing test, or an unstated behavior. Do not invent a severity the diff does not support.
5. Name what the reviewer should look at first, and what is out of scope for this request. If the user did not name a reviewer, leave the reviewer blank.
6. Validate that every file, requirement, and risk traces to the notes, and that the brief does not approve the change or tell anyone to merge.

## Example

User: Change: add a lint gate to the catalog build. Requirement: a warning fails the build. Diff touches `tools/build_index.py`. Tests: not run. Reviewer: not named.

Agent: The brief asks for a review of the lint gate. It states that tests were not run. The reviewer line stays blank. Nothing is merged.

## Boundaries

Do not open a pull request, push a branch, or approve the change. Show the brief and wait. This skill does not invent test results the user did not supply.
