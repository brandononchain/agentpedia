---
name: source-matrix-brief
description: >-
  Builds a short brief from sources the user already gathered. Use when the user
  asks for a brief that stays cited.
license: Apache-2.0
metadata:
  category: web-research
  subshelf: briefs
  tags: source, matrix, brief, web-research
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Source matrix brief

Builds a short brief from sources the user already gathered.

## Steps

1. List each source with the claim it supports from their notes.
2. Write the brief using only those claims.
3. Leave uncited statements out.
4. Do not browse new pages unless they paste them.
5. End with brief ready.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Source1: company blog says launch in March. Source2: 10-Q says revenue $12M. Question: launch timing and scale.

Agent: Launch: March per company blog. Scale proxy: $12M revenue per 10-Q. Brief ready. No uncited claims.

## Boundaries

Do not invent a source or scrape a site.
