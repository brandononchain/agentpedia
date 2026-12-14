---
name: design-critique
description: >-
  Get structured design feedback on usability, hierarchy, and consistency.
  Trigger with "review this design", "critique this mockup", "what do the user
  think of this screen?", or when sharing a Figma link or screenshot for
  feedback at any stage from exploration to final polish.
license: Apache-2.0
metadata:
  category: visual-design
  subshelf: layout
  tags: design, critique, visual
  added: "2026-12-14"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25
  upstreamPath: design/skills/design-critique/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Design critique

Do this one job: a design critique. Adapted from `anthropics/knowledge-work-plugins` at commit `ac1fedc80c31` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. The design: Figma URL, screenshot, or detailed description
3. Context: What is this? Who is it for? What stage (exploration, refinement, final)?
4. Focus (optional): "Focus on mobile" or "Focus on the onboarding flow"
5. What draws the eye first? Is that correct?
6. What's the emotional reaction?
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a design critique from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short design critique that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
