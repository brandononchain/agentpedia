---
name: measurement-log-layout
description: >-
  Lays out a measurement log from instruments, units, and fields the user names.
  Use when the user asks how to record a measurement series.
license: Apache-2.0
metadata:
  category: lab-methods
  subshelf: measurement
  tags: measurement, log, layout, lab-methods
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Measurement log layout

Lays out a measurement log from instruments, units, and fields the user names.

## Steps

1. List each instrument and unit the user named. Mark unknowns.
2. Propose columns only from fields they asked for (time, sample id, reading, operator).
3. Note how often they said to sample. Do not invent a cadence.
4. Add a row for uncertainty only if they stated how it is computed.
5. Validate the layout against their list. End with ready or gaps.

## Example

User: Need a log for pH meter readings every 15 minutes for two hours. Columns: time, sample id, pH, operator. No uncertainty method.

Agent: Columns: time, sample id, pH, operator. Cadence: every 15 min for 2 h. Uncertainty: unknown. Ready for the fields they named.

## Boundaries

Do not invent readings, claim calibration, or store instrument credentials.
