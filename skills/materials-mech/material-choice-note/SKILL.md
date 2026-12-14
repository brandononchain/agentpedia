---
name: material-choice-note
description: >-
  Compares candidate materials against load and environment facts the user
  states. Use when the user asks which material fits a stated use.
license: Apache-2.0
metadata:
  category: materials-mech
  subshelf: materials
  tags: material, choice, note, materials-mech
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Material choice note

Compares candidate materials against load and environment facts the user states.

## Steps

1. Record the load, environment, and constraints the user named.
2. List each candidate material they proposed. Do not add unstated alloys.
3. Map each candidate to the constraints using only properties they supplied or clearly labeled as general catalog facts they asked to use.
4. Flag missing properties as unknown instead of guessing.
5. Recommend only among candidates they listed. End with fit, weak fit, or insufficient data.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Need corrosion resistance in salt spray and yield above 250 MPa. Candidates: 316 stainless and 6061-T6. User supplied yield: 316 ≥ 205 MPa annealed unknown cold work; 6061-T6 ~276 MPa. Salt: user says 316 preferred.

Agent: Constraints: salt spray + yield >250 MPa. 6061-T6 meets yield from supplied ~276 MPa; salt preference favors 316 but annealed yield may be below 250 MPa without cold work data. Insufficient data on 316 yield form. Weak fit until 316 temper is stated.

## Boundaries

Do not order material, invent a datasheet value, or certify a part.
