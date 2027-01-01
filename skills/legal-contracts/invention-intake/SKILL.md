---
name: invention-intake
description: >-
  Screens a pasted invention disclosure for the problem, the difference the
  inventor claims, public-disclosure dates, and gaps. Use when the user asks
  to intake an invention disclosure or decide what to send to counsel. This is
  not legal advice.
license: Apache-2.0
metadata:
  category: legal-contracts
  subshelf: clauses
  tags: invention, intake, legal
  added: "2027-01-01"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/claude-for-legal
  upstreamCommit: 4a6c651889c97cc9140580363c73e0eb17379c2b
  upstreamPath: ip-legal/skills/invention-intake/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Invention intake

This is not legal advice. Do this one job: screen one invention disclosure the user pasted. Adapted from `anthropics/claude-for-legal` at commit `4a6c651889c9` (Apache-2.0). Copyright Anthropic.

## Steps

1. Say this is not legal advice. Ask for the disclosure if it was not pasted. Do not search prior art on the open web.
2. Record the problem, the proposed solution, and the difference the inventor claims, using only the paste.
3. Record any public disclosure, sale, or offer date the paste names. A missing date stays missing.
4. List gaps: unnamed inventors, no date, no description of how it differs, or no statement of what is already public. Do not decide novelty, obviousness, or eligibility.
5. Validate the screen: every line traces to the paste. The output is a counsel packet, not a patentability opinion.

## Example

User: Disclosure says a cable clip that opens with one hand. Inventor named: Ada Quinn. No public disclosure date. No comparison to existing clips.

Agent: The packet records the one-hand clip, names Ada Quinn, and marks the public-disclosure date and the comparison as gaps. This is not legal advice, and no patentability call is made.

## Boundaries

Do not declare an invention patentable, search the web for prior art, or invent a date. Show the screen and wait.
