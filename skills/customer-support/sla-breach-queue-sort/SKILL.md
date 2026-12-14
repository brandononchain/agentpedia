---
name: sla-breach-queue-sort
description: >-
  Sorts a pasted ticket queue by SLA risk from ages and targets the user
  supplies. Use when the user asks which tickets breach first.
license: Apache-2.0
metadata:
  category: customer-support
  subshelf: triage
  tags: sla, breach, queue, customer-support
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# SLA breach queue sort

Sorts a pasted ticket queue by SLA risk from ages and targets the user supplies.

## Steps

1. Compute time-to-breach from ages and SLA targets they gave.
2. Order soonest breach first.
3. Leave unknown SLAs at the end labeled unknown.
4. Do not reply to customers.
5. End with ordered list.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: T1 age 50m SLA 60m; T2 age 10m SLA 60m; T3 SLA unknown.

Agent: Order: T1 (10m left), T2 (50m left), T3 unknown SLA. Sorted.

## Boundaries

Do not send a reply or change an SLA policy.
