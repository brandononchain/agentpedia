---
name: ux-copy
description: >-
  Write or review UX copy — microcopy, error messages, empty states, CTAs.
  Trigger with "write copy for", "what should this button say?", "review this
  error message", or when naming a CTA, wording a confirmation dialog, filling
  an empty state, or writing onboarding text.
license: Apache-2.0
metadata:
  category: writing
  subshelf: outlines
  tags: ux, copy, writing
  added: "2026-12-14"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25
  upstreamPath: design/skills/ux-copy/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Ux copy

Do this one job: an ux copy. Adapted from `anthropics/knowledge-work-plugins` at commit `ac1fedc80c31` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. Clear: Say exactly what you mean. No jargon, no ambiguity.
3. Concise: Use the fewest words that convey the full meaning.
4. Consistent: Same terms for the same things everywhere.
5. Useful: Every word should help the user accomplish their goal.
6. Human: Write like a helpful person, not a robot.
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft an ux copy from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short ux copy that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
