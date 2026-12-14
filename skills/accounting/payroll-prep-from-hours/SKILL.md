---
name: payroll-prep-from-hours
description: >-
  Prepares a payroll worksheet from hours and rates the user supplies. Use when
  the user asks to compute gross pay before payroll runs.
license: Apache-2.0
metadata:
  category: accounting
  subshelf: payroll
  tags: payroll, prep, from, accounting
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Payroll prep from hours

Prepares a payroll worksheet from hours and rates the user supplies.

## Steps

1. Compute gross only from hours × rates they provided.
2. List overtime only with their OT rule and hours.
3. Leave taxes and deductions blank unless they supplied amounts.
4. Flag missing employee ids.
5. End with worksheet ready or blocked.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Emp 12: 40h × $25. Emp 15: 42h × $20, OT = 1.5× after 40. No tax rates given.

Agent: Emp12 gross $1,000. Emp15 gross 40×20 + 2×30 = $860. Taxes unknown. Worksheet ready for gross only.

## Boundaries

Do not submit payroll or move funds.
