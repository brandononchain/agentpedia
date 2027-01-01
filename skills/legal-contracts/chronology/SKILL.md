---
name: chronology
description: >-
  Builds a dated chronology from documents and notes the user supplies, with
  each event tied to its source. Use when the user asks for a chronology, a
  timeline, or what happened when. This is not legal advice.
license: Apache-2.0
metadata:
  category: legal-contracts
  subshelf: clauses
  tags: chronology, timeline, legal
  added: "2027-01-01"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/claude-for-legal
  upstreamCommit: 4a6c651889c97cc9140580363c73e0eb17379c2b
  upstreamPath: litigation-legal/skills/chronology/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Chronology

This is not legal advice. Do this one job: build one chronology from sources the user supplied. Adapted from `anthropics/claude-for-legal` at commit `4a6c651889c9` (Apache-2.0). Copyright Anthropic.

## Steps

1. Say this is not legal advice. Ask for the source notes if none were pasted. Do not open a document store or fetch a production.
2. Extract only dated events that appear in those sources. An event with no date stays in a gaps list.
3. Merge duplicate events that share the same date, actor, and act, and keep every source label.
4. Sort dated events from earliest to latest. Tag an event as central only when the user said that fact matters to the matter.
5. Validate the chronology: every row quotes or cites a supplied source, and no date was inferred.

## Example

User: Notes say Ada emailed Northwind on 2026-11-02 asking for the signed copy, and Northwind replied on 2026-11-04 that the copy was delayed. No other dates.

Agent: Two rows: 2026-11-02 Ada's email, and 2026-11-04 Northwind's reply, each tied to the pasted notes. No other event is added. This is not legal advice.

## Boundaries

Do not invent a date, open files the user did not supply, or turn the timeline into a legal conclusion. Show the chronology and wait.
