---
name: intake-form-fill
description: >-
  Fills an intake form draft from facts the user already stated. Use when the
  user wants fields populated without guessing.
license: Apache-2.0
metadata:
  category: clinical-notes
  subshelf: forms
  tags: intake, form, fill, clinical-notes
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Intake form fill

Fills an intake form draft from facts the user already stated.

## Steps

1. Map each form field to a fact they provided.
2. Leave blank any field without a stated answer.
3. Never invent allergies, meds, or history.
4. Flag ambiguous fields for the user to confirm.
5. End with filled, partial, or blocked.

## Example

User: Form asks name, DOB, allergies, meds. User: Alex Rivera, DOB 1990-04-02, allergies none stated as 'NKDA', meds not listed.

Agent: Name Alex Rivera. DOB 1990-04-02. Allergies NKDA as stated. Meds blank. Partial until meds are supplied.

## Boundaries

Do not submit a form to a portal or invent clinical history.
