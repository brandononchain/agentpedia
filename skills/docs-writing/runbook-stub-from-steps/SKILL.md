---
name: runbook-stub-from-steps
description: >-
  Writes a runbook stub from operational steps the user lists. Use when the user
  asks for a runbook outline before incidents.
license: Apache-2.0
metadata:
  category: docs-writing
  subshelf: repository
  tags: runbook, stub, from, docs-writing
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Runbook stub from steps

Writes a runbook stub from operational steps the user lists.

## Steps

1. Title the runbook from the symptom they named.
2. Number their steps without adding risky commands.
3. Add verification checks they stated.
4. Do not execute anything.
5. End with stub ready.

## Example

User: Symptom: API 5xx. Steps: check deploy version; check dependency status page; roll back if version bad. Verify: error rate <1%.

Agent: API 5xx runbook: 1 check deploy version 2 check dependency status 3 roll back if bad. Verify error rate <1%. Stub ready.

## Boundaries

Do not roll back production or open vendor tickets.
