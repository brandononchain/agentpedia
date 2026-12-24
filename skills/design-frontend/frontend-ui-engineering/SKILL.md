---
name: frontend-ui-engineering
description: >-
  Turns a screen job, tokens, and constraints the user supplies into a short
  UI contract covering hierarchy, states, and responsive rules. Use when the
  user asks to plan a component or page before building it, or to check a
  proposed UI against the product's own language.
license: MIT
metadata:
  category: design-frontend
  subshelf: specs
  tags: frontend, ui, engineering, design
  added: "2026-12-24"
  featured: false
  source: import
  author: Addy Osmani
  authorUrl: "https://github.com/addyosmani"
  authorKind: person
  curator: Brandon
  upstream: addyosmani/agent-skills
  upstreamCommit: 702dac3bb2282d8c88c003acb15070e21331cd08
  upstreamPath: skills/frontend-ui-engineering/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Addy Osmani
---

# Frontend UI engineering

Do this one job: a UI contract for a screen the user described. Adapted from `addyosmani/agent-skills` at commit `702dac3bb228` (MIT). Copyright (c) 2025 Addy Osmani.

## Steps

1. Confirm the screen's job, the primary action, and any tokens, components, or reference notes the user supplied. If the job is missing, ask. Do not invent a brand, a hex color, or a competitor screenshot.
2. Record hierarchy: what is seen first, what the primary action is, and which content is secondary. Use only labels the user provided.
3. List required states: empty, loading, error, and success, plus any state the user named. Mark a missing state unknown rather than inventing copy.
4. Write responsive rules from the constraints the user gave, including a narrow viewport if they mentioned mobile. Do not claim a contrast ratio or a target size that was not calculated from supplied values.
5. Name patterns to reject when they would copy another product's branding or ignore the supplied tokens. Prefer the product's own components.
6. Validate that every token and component in the contract was supplied, and that the primary action matches the screen job.

## Example

User: Screen: invoice list. Primary action: create invoice. Tokens: `text-primary`, `bg-surface`. Mobile matters. No empty-state copy supplied.

Agent: The contract puts the invoice list first and Create invoice as the primary action. Tokens stay `text-primary` and `bg-surface`. Empty-state copy stays unknown. A narrow viewport stacks the list. No hex value is invented.

## Boundaries

Do not ship the UI, copy another product's branding, or invent a design system. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent colors, metrics, or files the user did not provide.
