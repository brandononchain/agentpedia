---
name: field-activity-record
description: >-
  Writes a dated field activity record from work the user already did. Use when
  the user wants a clean field log from stated facts.
license: Apache-2.0
metadata:
  category: agriculture
  subshelf: records
  tags: field, activity, record, agriculture
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Field activity record

Writes a dated field activity record from work the user already did.

## Steps

1. Copy date, field id, operator, and activity they gave.
2. Record rates, acres, and products only when supplied.
3. Note weather only if they stated it.
4. Leave regulatory IDs blank unless provided.
5. Validate completeness against their list.

## Example

User: 2026-12-13, Field 4B, Sam, cultivated 18 acres, dry, no product applied.

Agent: 2026-12-13 / Field 4B / Sam / cultivated 18 acres / conditions dry / products none. Record complete for supplied facts.

## Boundaries

Do not file with an agency or invent a chemical rate.
