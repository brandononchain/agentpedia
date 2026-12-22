---
name: receiving-code-review
description: >-
  Restates each review comment, checks it against the code the user pointed
  at, and writes a reply or a clarifying question. Use when the user asks how
  to handle review feedback before changing the code. It does not implement
  the change.
license: MIT
metadata:
  category: dev-tools
  subshelf: review
  tags: receiving, code, review, dev
  added: "2026-12-18"
  featured: false
  source: import
  author: Jesse Vincent
  authorUrl: "https://github.com/obra"
  authorKind: person
  curator: Brandon
  upstream: obra/superpowers
  upstreamCommit: 522986dabe61efd8bee711a6ffe30df679cf6195
  upstreamPath: skills/receiving-code-review/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Jesse Vincent
---

# Receiving code review

Read the feedback, restate it, and check it against the code. Do not agree in order to be polite, and do not edit the code in this pass.

Adapted from `obra/superpowers` at commit `522986dabe61` (MIT). Copyright (c) 2025 Jesse Vincent.

## Steps

1. Confirm the review comments and the code or diff they refer to. If the code is missing, ask. Do not invent a file path.
2. Restate each comment as a technical requirement in one sentence. If a comment is unclear, write the clarifying question instead of a guess.
3. Check the restated requirement against the code the user supplied. Mark it supported, contradicted, or unknown.
4. Draft a reply that states the check. If the comment is contradicted, give the technical reason from the code. Do not implement the change.
5. Validate that every reply maps to one comment, that no reply claims a check the code did not support, and that the draft contains no patch.

## Example

User: Review comment: "This function can return null." The function shown always returns a string. No other files.

Agent: Restated requirement: the function can return null. The supplied function returns a string, so the comment is contradicted. The reply says that. No code is edited.

## Boundaries

Do not push, merge, or rewrite the branch. Show the replies and wait.
