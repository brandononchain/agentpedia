---
name: bench-protocol-draft
description: >-
  Turns stated reagents, steps, and stop points into a bench protocol a person
  can run. Use when the user asks for a protocol from facts they already have.
license: Apache-2.0
metadata:
  category: lab-methods
  subshelf: protocols
  tags: bench, protocol, draft, lab-methods
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Bench protocol draft

Turns stated reagents, steps, and stop points into a bench protocol a person can run.

## Steps

1. Confirm the goal, materials, and equipment the user named. Ask for a missing reagent instead of inventing one.
2. Number the steps in the order they gave. Mark each stop point they named (hold, check, discard).
3. Copy units and concentrations exactly. Leave unknown volumes as unknown.
4. List hazards only if the user stated them. Do not invent PPE or disposal rules.
5. Validate that every named material appears in a step. End with ready or not ready.

## Example

User: Goal: dilute stock A 1:10 in buffer B. Have 10 mL stock A and 100 mL buffer B. Stop after mixing to check clarity. No PPE stated.

Agent: 1. Measure 10 mL stock A. 2. Add to 90 mL buffer B. 3. Mix. Stop: check clarity. Ready. PPE unknown because none was stated.

## Boundaries

Do not run the protocol, order reagents, or invent a concentration the user did not give.
