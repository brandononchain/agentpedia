---
name: work-order-draft
description: >-
  Drafts a maintenance work order from symptoms and asset ids the user states.
  Use when the user wants a work order before a tech is assigned.
license: Apache-2.0
metadata:
  category: built-environment
  subshelf: maintenance
  tags: work, order, draft, built-environment
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Work order draft

Drafts a maintenance work order from symptoms and asset ids the user states.

## Steps

1. Copy asset id, location, and symptoms they described.
2. List requested trades only if they named them.
3. Priority stays as they stated. Do not escalate on your own.
4. Parts and access notes only from their text.
5. End with draft ready or blocked.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Asset AHU-3, roof, loud bearing noise on start, priority medium, need HVAC tech, access via roof hatch.

Agent: AHU-3 / roof / loud bearing on start / medium / HVAC / roof hatch access. Draft ready. Not assigned.

## Boundaries

Do not dispatch a tech, purchase parts, or change a BMS setpoint.
