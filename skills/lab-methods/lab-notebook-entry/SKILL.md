---
name: lab-notebook-entry
description: >-
  Writes a dated lab notebook entry from observations and materials the user
  already recorded. Use when the user wants a notebook page from stated facts.
license: Apache-2.0
metadata:
  category: lab-methods
  subshelf: notebooks
  tags: lab, notebook, entry, lab-methods
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Lab notebook entry

Writes a dated lab notebook entry from observations and materials the user already recorded.

## Steps

1. Copy the date, operator, and experiment title they gave. Ask if the date is missing.
2. Restate materials and lot numbers only when supplied.
3. Record observations in their words. Label speculation as speculation.
4. List next steps they named. Do not invent results.
5. Validate that every claim traces to their text. End with complete or incomplete.

## Example

User: 2026-12-14, Jordan. Titration of sample S12. Used 0.1 M NaOH, lot N-44. Endpoint cloudy at 12.4 mL. Next: repeat with fresh indicator.

Agent: Date 2026-12-14 / Jordan / Titration S12. Materials: 0.1 M NaOH lot N-44. Observation: cloudy endpoint at 12.4 mL. Next: repeat with fresh indicator. Complete for supplied facts.

## Boundaries

Do not diagnose a sample, alter a raw number, or claim a result that was not recorded.
