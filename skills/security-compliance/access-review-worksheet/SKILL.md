---
name: access-review-worksheet
description: >-
  Builds an access review worksheet from account lists the user pastes. Use when
  the user asks to prepare a periodic access review.
license: Apache-2.0
metadata:
  category: security-compliance
  subshelf: evidence
  tags: access, review, worksheet, security-compliance
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Access review worksheet

Builds an access review worksheet from account lists the user pastes.

## Steps

1. Tabulate user, role, and last login from their export.
2. Flag dormant accounts using the inactivity rule they stated.
3. Do not revoke access.
4. Leave owners blank unless supplied.
5. End with worksheet ready.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Users: a@x role admin last 2026-01-01; b@x role user last 2026-12-01. Dormant if >180 days before 2026-12-14.

Agent: a@x admin dormant. b@x user active. Worksheet ready. No revokes performed.

## Boundaries

Do not disable accounts or invent login times.
