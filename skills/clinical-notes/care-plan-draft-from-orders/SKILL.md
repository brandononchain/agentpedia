---
name: care-plan-draft-from-orders
description: >-
  Drafts a care-plan outline from goals and orders a clinician already stated.
  Use when the user wants a structured draft the clinician still owns.
license: Apache-2.0
metadata:
  category: clinical-notes
  subshelf: care-plans
  tags: care, plan, draft, clinical-notes
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Care plan draft from orders

Drafts a care-plan outline from goals and orders a clinician already stated.

## Steps

1. Copy goals, orders, and owners exactly as supplied.
2. Keep schedule language tentative unless they gave firm dates.
3. Mark missing owners as unassigned.
4. Do not add clinical orders.
5. End with draft for clinician review.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Goal: walk 10 minutes twice daily. Order: PT evaluate and treat. Owner: PT. Follow-up with PCP in 4 weeks per note.

Agent: Goal: walk 10 min twice daily. Order: PT evaluate and treat (PT). Follow-up PCP ~4 weeks per note. Draft for clinician review.

## Boundaries

Do not diagnose, change an order, or contact a patient.
