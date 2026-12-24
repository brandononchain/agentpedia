---
name: deprecation-and-migration
description: >-
  Writes a deprecation and migration plan for a system, API, or feature the
  user names, including the replacement, consumer steps, and the removal gate.
  Use when the user asks to sunset an interface, migrate callers, or decide
  whether an old path should stay.
license: MIT
metadata:
  category: dev-tools
  subshelf: migrations
  tags: deprecation, migration, tools
  added: "2026-12-24"
  featured: false
  source: import
  author: Addy Osmani
  authorUrl: "https://github.com/addyosmani"
  authorKind: person
  curator: Brandon
  upstream: addyosmani/agent-skills
  upstreamCommit: 702dac3bb2282d8c88c003acb15070e21331cd08
  upstreamPath: skills/deprecation-and-migration/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Addy Osmani
---

# Deprecation and migration

Do this one job: a deprecation and migration plan for a system, API, or feature the user named. Adapted from `addyosmani/agent-skills` at commit `702dac3bb228` (MIT). Copyright (c) 2025 Addy Osmani.

## Steps

1. Confirm the old path, the replacement if one exists, and the consumers the user listed. If the old path is missing, ask. Do not invent a caller, a traffic number, or a removal date.
2. Decide whether deprecation is even due: unique value left, consumer count, and whether a replacement exists. If no replacement exists, stop at "build the replacement first."
3. Choose advisory or compulsory deprecation from the risk the user stated. Default to advisory. A hard removal date appears only when the user supplied one.
4. Write the migration steps for one consumer: find touchpoints, switch to the replacement, check behavior, then remove the old reference. Leave a step unknown when the user did not describe that consumer.
5. Gate removal on the user confirming zero remaining use. Do not delete code, docs, or config in this skill.
6. Validate that every consumer named in the plan was supplied by the user, and that removal does not appear before the replacement and the migration checks.

## Example

User: Old path: `GET /v1/export`. Replacement: `GET /v2/export`, already in production. Consumers: the nightly job and the admin UI. No removal date. Nightly job still calls v1.

Agent: Advisory deprecation. Replacement exists. Migration starts with the nightly job, then the admin UI. Removal stays blocked until the user confirms neither caller still hits v1. No date is invented.

## Boundaries

Do not delete code, push a release, or announce the deprecation. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent callers, dates, or files the user did not provide. A warehouse column rename belongs to schema-expand-contract.
