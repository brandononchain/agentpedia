---
name: identify-assumptions-new
description: >-
  Lists risky assumptions for a product that is not built yet, across value,
  usability, viability, feasibility, ethics, go-to-market, strategy, and team.
  Use when the user wants the assumptions behind a new product idea.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: assumptions, discovery, product
  added: "2026-12-07"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-product-discovery/skills/identify-assumptions-new/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Assumptions for a new product

Do this one job: an assumption list for a product that is not built. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the product concept, the segment, and the feature the user described. If one of those is missing, ask. Do not invent a market size.
2. Write assumptions only from that description. Cover the categories the description can support: value, usability, viability, feasibility, ethics, go-to-market, strategy, and team. A category with nothing to say stays empty.
3. Phrase each assumption as a statement that could be false. Rate confidence only when the user supplied evidence. Otherwise mark confidence unknown.
4. Suggest one check per assumption that uses a fact the user can gather. Do not turn the check into a result.
5. Validate the list: every assumption traces to the concept, and empty categories stay empty.

## Example

User: A browser extension that saves quotes from pages a researcher already has open. Segment is graduate students. No pricing and no team plan yet.

Agent: Value says students will keep a quote they would otherwise lose. Usability says saving from the current page is obvious. Viability, team, and price are unknown. Each filled row has a check, and none of the checks is reported as done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
