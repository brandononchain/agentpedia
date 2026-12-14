---
name: documentation-and-adrs
description: >-
  Records decisions and documentation, and detects when documentation has
  drifted from the code it describes. Use when the user need to document an
  architecture decision (ADR) or the reasoning behind a design choice, when
  changing public APIs, shipping features, when docs may be stale or out of sync
  with the code.
license: MIT
metadata:
  category: docs-writing
  subshelf: repository
  tags: documentation, adrs, docs
  added: "2026-12-14"
  featured: false
  source: import
  author: Addy Osmani
  authorUrl: "https://github.com/addyosmani"
  authorKind: person
  curator: Brandon
  upstream: addyosmani/agent-skills
  upstreamCommit: 57d90c8b288b6d87787e6451f24af6e095ef4488
  upstreamPath: skills/documentation-and-adrs/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Addy Osmani
---

# Documentation and adrs

Do this one job: a documentation and adrs. Adapted from `addyosmani/agent-skills` at commit `57d90c8b288b` (MIT). Copyright (c) 2025 Addy Osmani

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. Choosing a framework, library, or major dependency
3. Designing a data model or database schema
4. Selecting an authentication strategy
5. Deciding on an API architecture (REST vs. GraphQL vs. tRPC)
6. Choosing between build tools, hosting platforms, or infrastructure
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a documentation and adrs from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short documentation and adrs that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
