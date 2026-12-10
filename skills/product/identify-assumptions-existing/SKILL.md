---
name: identify-assumptions-existing
description: >-
  Lists risky assumptions for a feature on a product that already exists,
  across value, usability, viability, and feasibility. Use when the user wants
  to stress-test a feature idea before building more of it.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: assumptions, existing, product
  added: "2026-12-09"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-product-discovery/skills/identify-assumptions-existing/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Identify assumptions for an existing product

Do this one job: the assumptions that could make a feature on a live product fail. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the live product, the feature idea, the segment, and any research the user pasted. Ask for a missing feature statement. Do not treat a new product as if it already shipped.
2. List assumptions in four groups: value (the problem is real), usability (people can use it), viability (sales, finance, or policy can support it), and feasibility (it can be built with the stack the user named).
3. For each assumption, say what would show it is false and the smallest check that uses only material the user has. If the check needs data they did not provide, label the check unknown.
4. Do not score a person and do not invent a customer quote. A confidence word is only "not stated" unless the user picked high, medium, or low.
5. Validate the list: every assumption is about the feature they named, and no number appears that they did not supply.

## Example

User: Live scheduling app for clinics. Feature: a two-minute handoff card. Segment is front-desk staff. No interviews pasted.

Agent: Value assumption: staff will fill the card if it replaces the current sticky note. The falsifier is a week of unused cards. The check is unknown until they paste usage. No quote is invented.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
