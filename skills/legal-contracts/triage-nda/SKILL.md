---
name: triage-nda
description: >-
  Sorts a pasted NDA into a green, yellow, or red review pile from the clauses
  the text actually contains. Use when the user asks to triage an NDA or screen
  it for a missing carveout, a non-solicit, or a non-compete. This is not legal
  advice.
license: Apache-2.0
metadata:
  category: legal-contracts
  subshelf: ndas
  tags: nda, triage, legal
  added: "2027-01-01"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: cda82fc853026cda5cfac488ea6d931cf5c89859
  upstreamPath: legal/skills/triage-nda/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Triage NDA

This is not legal advice. Do this one job: sort one pasted NDA into a review pile from the words on the page. Adapted from `anthropics/knowledge-work-plugins` at commit `cda82fc85302` (Apache-2.0). Copyright Anthropic.

## Steps

1. Say this is not legal advice. Ask for the NDA text if it was not pasted. Do not fetch a URL or open a document store.
2. Record whether the paste is mutual or one-way, and name the parties as written. A missing party stays missing.
3. Quote each of these if present: confidential-information definition, term, return or destroy duty, residual knowledge, non-solicit, non-compete, and a carveout for information that is public or independently developed.
4. Place the NDA in one pile: green when the paste is a short mutual form with the definition, term, return duty, and public-information carveout, and with no non-solicit or non-compete; yellow when a carveout is missing or a residual-knowledge clause appears; red when a non-solicit, a non-compete, or a one-way duty the user did not expect appears. If the paste is too short to tell, leave the pile unknown.
5. Validate the pile against the quotes. Do not say the NDA is safe to sign, and do not invent a clause the paste does not contain.

## Example

User: Mutual NDA between Northwind LLC and Ada Quinn. Confidential information is defined. Term is two years. Copies return on request. Public information is carved out. No non-solicit.

Agent: The paste is mutual, names both parties, and includes the definition, term, return duty, and public-information carveout. No non-solicit appears. The pile is green for a closer read. This is not legal advice, and it is not a recommendation to sign.

## Boundaries

Do not tell the user to sign, send the NDA, or fill a missing clause from a standard form. Show the pile and wait. This skill does not invent parties or clauses the user did not provide.
