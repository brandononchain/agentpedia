---
name: ip-clause-review
description: >-
  Restates IP clauses the user pasted, including assignment, ownership, license
  scope, warranty, and indemnity, and marks anything missing. Use when the user
  asks to review IP terms in an agreement. This is not legal advice.
license: Apache-2.0
metadata:
  category: legal-contracts
  subshelf: clauses
  tags: ip, clause, review, legal
  added: "2027-01-01"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/claude-for-legal
  upstreamCommit: 4a6c651889c97cc9140580363c73e0eb17379c2b
  upstreamPath: ip-legal/skills/ip-clause-review/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# IP clause review

This is not legal advice. Do this one job: restate the IP clauses in one agreement the user pasted. Adapted from `anthropics/claude-for-legal` at commit `4a6c651889c9` (Apache-2.0). Copyright Anthropic.

## Steps

1. Say this is not legal advice. Ask for the agreement text if it was not pasted. Do not fetch a Drive link.
2. Record the agreement type and which side the user said they are on. If the side is missing, ask. Do not guess.
3. Quote and restate each IP clause that appears: assignment, ownership, license grant, warranty, and indemnity. A missing clause stays missing.
4. For an employment, consulting, or statement-of-work paste, mark whether an assignment of work product is present, with the quote.
5. Validate the review: every restatement traces to a quote, and the skill does not say whether to sign.

## Example

User: Consulting paste. User is the consultant. Clause 4 says work product assigns to Northwind on payment. No license-back, warranty, or indemnity appears.

Agent: Clause 4 is quoted and restated as an assignment on payment. License-back, warranty, and indemnity are missing. This is not legal advice, and the missing clauses are not filled in.

## Boundaries

Do not tell the user to sign, invent a clause, or decide who owns the work. Show the review and wait.
