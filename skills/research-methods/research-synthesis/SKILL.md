---
name: research-synthesis
description: >-
  Synthesize user research into themes, insights, and recommendations. Use when
  the user have interview transcripts, survey results, usability test notes,
  support tickets, or NPS responses that need to be distilled into patterns,
  user segments, and prioritized next steps
license: Apache-2.0
metadata:
  category: research-methods
  subshelf: study-plans
  tags: research, synthesis, research
  added: "2026-12-14"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25
  upstreamPath: design/skills/research-synthesis/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Research synthesis

Do this one job: a research synthesis. Adapted from `anthropics/knowledge-work-plugins` at commit `ac1fedc80c31` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. Interview transcripts or notes
3. Survey results (CSV, pasted data)
4. Usability test recordings or notes
5. Support tickets or feedback
6. Include raw quotes — Direct participant quotes make insights credible and memorable.
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a research synthesis from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short research synthesis that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
