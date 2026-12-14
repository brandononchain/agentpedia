---
name: coding-worksheet-admin
description: >-
  Lays out an admin coding worksheet from visit facts the user already
  documented. Use when the user wants a coding worksheet without clinical
  decisions.
license: Apache-2.0
metadata:
  category: healthcare-ops
  subshelf: coding-admin
  tags: coding, worksheet, admin, healthcare-ops
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Coding worksheet admin

Lays out an admin coding worksheet from visit facts the user already documented.

## Steps

1. Copy visit type, documented services, and coder notes they provided.
2. Place codes only when the user already proposed them.
3. List questions for the coder or clinician where documentation is thin.
4. Never choose a clinical code on your own.
5. End with worksheet ready for human coding review.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Established office visit, documentation lists expanded problem-focused history. User proposes 99213. Queried: medical decision making not described.

Agent: Visit: established office. Proposed 99213 by user. Query: MDM not described. Worksheet ready for human coding review.

## Boundaries

Do not finalize codes for billing or override a coder.
