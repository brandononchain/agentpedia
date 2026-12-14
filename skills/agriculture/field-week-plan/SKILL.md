---
name: field-week-plan
description: >-
  Builds a field week plan from crops, tasks, and weather constraints the user
  states. Use when the user asks what field work to schedule.
license: Apache-2.0
metadata:
  category: agriculture
  subshelf: field-plans
  tags: field, week, plan, agriculture
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Field week plan

Builds a field week plan from crops, tasks, and weather constraints the user states.

## Steps

1. List fields, crops, and tasks they named with dates or windows.
2. Respect weather and labor constraints they stated. Do not invent forecast data.
3. Order tasks without overlapping crews they said were single-threaded.
4. Mark chemical or irrigation steps only when they provided product or volume facts.
5. End with a day-by-day plan or blocked on missing constraints.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: North field corn needs cultivation Mon–Tue if dry. South field hay cut Wed. One tractor. Rain likely Thursday per user note.

Agent: Mon–Tue: cultivate north if dry. Wed: cut south hay. Thu: hold per user rain note. One tractor respected. Plan ready from stated facts.

## Boundaries

Do not purchase inputs, file a pesticide record, or invent a weather forecast.
