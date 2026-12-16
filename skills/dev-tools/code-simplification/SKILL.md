---
name: code-simplification
description: >-
  Rewrites pasted code so it is easier to read while the inputs, outputs, and
  errors stay the same. Use when the user asks to simplify a function that
  already works. It does not change behavior to make a test pass.
license: MIT
metadata:
  category: dev-tools
  subshelf: review
  tags: simplify, code, dev
  added: "2026-12-16"
  featured: false
  source: import
  author: Addy Osmani
  authorUrl: "https://github.com/addyosmani"
  authorKind: person
  curator: Brandon
  upstream: addyosmani/agent-skills
  upstreamCommit: 57d90c8b288b6d87787e6451f24af6e095ef4488
  upstreamPath: skills/code-simplification/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Addy Osmani
---

# Code simplification

Do this one job: a clearer rewrite of code the user pasted. Adapted from `addyosmani/agent-skills` at commit `57d90c8b288b` (MIT). Copyright (c) 2025 Addy Osmani

## Steps

1. Confirm the pasted code and what must stay the same. If the code is missing, ask. Do not fetch a style file.
2. Rewrite for names and straight control flow. Keep the same inputs, outputs, errors, and side effects. If a simpler form would change one of those, do not make that change.
3. Say, in one line, what stayed the same. Do not drop a helper whose name is the only explanation of a step.
4. Do not edit a test so the new code passes. If the rewrite needs a test to change, it is a behavior change. Show the original instead.
5. Validate the rewrite against the paste: every branch in the original still has a home, or is named as removed because it was unreachable in the paste. Show the rewrite and wait. Do not commit.

## Example

User: Simplify `label = isNew ? "New" : isUpdated ? "Updated" : "Active"`. Same three outputs. Do not commit.

Agent: An if-ladder that returns New, Updated, or Active for the same conditions. The one-line note says the three outputs are unchanged. No test is edited and nothing is committed.

## Boundaries

Do not commit, push, or delete anything. Show the rewrite and wait. Do not install packages or phone a vendor. This skill does not change behavior the user did not ask to change.
