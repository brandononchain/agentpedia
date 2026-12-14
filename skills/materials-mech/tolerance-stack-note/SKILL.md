---
name: tolerance-stack-note
description: >-
  Builds a tolerance stack note from dimensions and fits the user pastes. Use
  when the user asks whether a stack-up will assemble.
license: Apache-2.0
metadata:
  category: materials-mech
  subshelf: tolerances
  tags: tolerance, stack, note, materials-mech
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Tolerance stack note

Builds a tolerance stack note from dimensions and fits the user pastes.

## Steps

1. List each dimension and tolerance the user pasted in stack order.
2. Sum worst-case only from those numbers. Mark bilateral vs unilateral as they wrote them.
3. Compare the stack to the clearance or interference they stated.
4. Flag missing datums or unspecified tolerances as gaps.
5. End with assembles, may bind, or insufficient data.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Shaft 10.000±0.010 into housing 10.050±0.020. Want clearance fit always.

Agent: Min clearance = 10.030 − 10.010 = 0.020. Max clearance = 10.070 − 9.990 = 0.080. Always clearance from supplied numbers. Assembles as clearance fit.

## Boundaries

Do not change a drawing, invent a datum, or approve a production release.
