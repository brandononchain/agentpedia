---
name: accessibility-review
description: >-
  Run a WCAG 2.1 AA accessibility audit on a design or page. Trigger with "audit
  accessibility", "check a11y", "is this accessible?", or when reviewing a
  design for color contrast, keyboard navigation, touch target size, or screen
  reader behavior before handoff.
license: Apache-2.0
metadata:
  category: design-frontend
  subshelf: review
  tags: accessibility, review, design
  added: "2026-12-14"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25
  upstreamPath: design/skills/accessibility-review/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Accessibility review

Do this one job: an accessibility review. Adapted from `anthropics/knowledge-work-plugins` at commit `ac1fedc80c31` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. 1.1.1 Non-text content has alt text
3. 1.3.1 Info and structure conveyed semantically
4. 1.4.3 Contrast ratio = 4.5:1 (normal text), = 3:1 (large text)
5. 1.4.11 Non-text contrast = 3:1 (UI components, graphics)
6. 2.1.1 All functionality available via keyboard
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft an accessibility review from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short accessibility review that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
