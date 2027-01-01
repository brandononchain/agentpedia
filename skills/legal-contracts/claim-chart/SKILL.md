---
name: claim-chart
description: >-
  Maps each element of a pasted claim or cause of action to evidence the user
  supplies, and marks gaps. Use when the user asks for a claim chart, an
  element chart, or a proof chart. This is not legal advice.
license: Apache-2.0
metadata:
  category: legal-contracts
  subshelf: clauses
  tags: claim, chart, legal
  added: "2027-01-01"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/claude-for-legal
  upstreamCommit: 4a6c651889c97cc9140580363c73e0eb17379c2b
  upstreamPath: litigation-legal/skills/claim-chart/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Claim chart

This is not legal advice. Do this one job: map one pasted claim or cause of action onto evidence the user supplied. Adapted from `anthropics/claude-for-legal` at commit `4a6c651889c9` (Apache-2.0). Copyright Anthropic.

## Steps

1. Say this is not legal advice. Ask for the claim text and the evidence notes if either is missing. Do not fetch a patent or a docket.
2. Split the claim into the elements the user pasted. Do not add an element from memory of a statute or a patent.
3. For each element, quote the evidence note that addresses it, or mark the cell as a gap.
4. List the gaps first. Do not fill a gap with a guessed exhibit, witness, or date.
5. Validate the chart: every filled cell cites a supplied note, every empty cell stays empty, and no filing or trial step is recommended.

## Example

User: Claim elements pasted: a written offer, and acceptance by the named date. Notes: an email offer dated 2026-10-01. No acceptance note.

Agent: The offer cell quotes the 2026-10-01 email. The acceptance cell is a gap. This is not legal advice, and no missing acceptance is invented.

## Boundaries

Do not recommend a filing, invent evidence, or say a claim is proven. Show the chart and wait. This skill does not invent elements or exhibits the user did not provide.
