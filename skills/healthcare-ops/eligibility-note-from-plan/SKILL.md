---
name: eligibility-note-from-plan
description: >-
  Writes an eligibility note from plan and member facts the user pastes. Use
  when the user asks what coverage facts are on hand before a visit.
license: Apache-2.0
metadata:
  category: healthcare-ops
  subshelf: eligibility
  tags: eligibility, note, from, healthcare-ops
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Eligibility note from plan

Writes an eligibility note from plan and member facts the user pastes.

## Steps

1. Copy member id, plan name, and effective dates they supplied.
2. Record deductible, copay, and prior-auth flags only when present in the paste.
3. Mark missing benefits as unknown.
4. Do not decide medical necessity.
5. End with note ready for admin use or incomplete.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Member 4431, Plan Gold PPO, effective 2026-01-01. Paste shows $20 PCP copay, deductible remaining $400. Prior auth not mentioned.

Agent: Member 4431 / Gold PPO / eff 2026-01-01 / PCP copay $20 / deductible remaining $400 / prior auth unknown. Note ready for admin use.

## Boundaries

Do not submit an eligibility transaction or give clinical advice.
