---
name: denial-reason-log
description: >-
  Turns denial letters the user pastes into a structured reason log. Use when
  the user asks to organize claim denials before rework.
license: Apache-2.0
metadata:
  category: healthcare-ops
  subshelf: claims
  tags: denial, reason, log, healthcare-ops
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Denial reason log

Turns denial letters the user pastes into a structured reason log.

## Steps

1. Extract claim id, denial code, and payer text they pasted.
2. Group identical reasons.
3. List rework actions only when the letter states them or the user names them.
4. Do not promise payment.
5. End with log ready or incomplete.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Claim A1 denied CO-4; Claim A2 denied CO-4; Claim B9 denied CO-16 missing attachment. User will attach chart for B9.

Agent: CO-4: A1, A2. CO-16 missing attachment: B9 — user will attach chart. Log ready. No payment promised.

## Boundaries

Do not appeal a denial or contact a payer.
