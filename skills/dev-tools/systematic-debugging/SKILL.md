---
name: systematic-debugging
description: >-
  Finds a root cause from the error, the stack, and the failing check the user
  pasted, and stops before a fix. Use when the user hits a bug or a test
  failure and wants the cause before anyone changes the code.
license: MIT
metadata:
  category: dev-tools
  subshelf: review
  tags: systematic, debugging, dev
  added: "2026-12-01"
  featured: false
  source: import
  author: Jesse Vincent
  authorUrl: "https://github.com/obra"
  authorKind: person
  curator: Brandon
  upstream: obra/superpowers
  upstreamCommit: 22f0b463e7a5e579904dd6211a520321035526f7
  upstreamPath: skills/systematic-debugging/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Jesse Vincent
---

# Systematic debugging

Do this one job: a root-cause note. Adapted from `obra/superpowers` at commit `22f0b463e7a5` (MIT). Copyright (c) 2025 Jesse Vincent

## Steps

1. Read the error text, the stack, and the failing check the user pasted. Ask when the failure output is missing. Do not guess a line number that is not in the paste.
2. Restate the expected behavior and the actual behavior in the user's words.
3. State one hypothesis the pasted evidence can support. When two causes still fit, say so and name the single check that would separate them.
4. Stop at the cause and that check. Do not write the patch in this skill.
5. Validate the draft against that list: every file, line, and message traces to the paste, and a missing fact stays unknown.

## Example

User: The test `adds tax` failed. Expected 108, got 100. The stack points at `total` in invoice.py line 40. The function returns the subtotal. I have not changed the code.

Agent: Expected 108, actual 100, at invoice.py line 40, as pasted. Hypothesis: `total` returns the subtotal and never adds tax. The check that would separate this from a bad expected value is to print the tax input at line 40. No patch is written.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
