---
name: demand-draft
description: >-
  Drafts a demand letter from parties, facts, and amounts the user supplies.
  Use when the user asks to draft a demand letter from a finished intake. This
  is not legal advice, and the letter is not sent.
license: Apache-2.0
metadata:
  category: legal-contracts
  subshelf: clauses
  tags: demand, letter, legal
  added: "2027-01-01"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/claude-for-legal
  upstreamCommit: 4a6c651889c97cc9140580363c73e0eb17379c2b
  upstreamPath: litigation-legal/skills/demand-draft/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Demand draft

This is not legal advice. Do this one job: draft one demand letter from facts the user supplied. Adapted from `anthropics/claude-for-legal` at commit `4a6c651889c9` (Apache-2.0). Copyright Anthropic.

## Steps

1. Say this is not legal advice. Confirm the sender, the recipient, the facts, the amount if any, and the response date if the user named one. Ask for a missing party. Do not invent an address or a deadline.
2. Draft a letter with a sender block, a recipient block, a short subject line, the supplied facts in date order, and the request the user stated.
3. Include an amount only when the user stated it. A missing figure stays blank.
4. Mark the draft as a starting point for the user's review. Do not add a threat, a statute citation, or a privilege legend the user did not supply.
5. Validate the draft: every fact traces to the intake, no party was invented, and the letter is not sent.

## Example

User: From Ada Quinn to Northwind LLC. On 2026-12-01 Northwind kept a deposit of 400 after cancelling. Ada asks for the 400 back by 2027-01-15.

Agent: The draft names both parties, states the 2026-12-01 cancellation and the 400 deposit, and asks for return by 2027-01-15. No extra amount is added. The letter is not sent. This is not legal advice.

## Boundaries

Do not send the letter, invent a deadline, or add a legal threat the user did not state. Show the draft and wait.
