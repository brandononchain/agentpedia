---
name: dpa-review
description: >-
  Checks a data processing agreement the user pasted for the parties, the data,
  the term, subprocessors, security, breach notice, and deletion. Use when the
  user asks for a DPA review. This is not legal advice.
license: Apache-2.0
metadata:
  category: legal-contracts
  subshelf: clauses
  tags: dpa, review, legal
  added: "2026-12-11"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/claude-for-legal
  upstreamCommit: 4a6c651889c97cc9140580363c73e0eb17379c2b
  upstreamPath: privacy-legal/skills/dpa-review/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# DPA review

This is not legal advice. Do this one job: a checklist of a data processing agreement the user pasted. Adapted from `anthropics/claude-for-legal` at commit `4a6c651889c9` (Apache-2.0). Copyright Anthropic

## Steps

1. Say this is not legal advice before the checklist. Ask whether the user is the processor or the controller when they have not said. Do not decide the role from memory.
2. Mark each item present or missing, with a short quote: the parties, the subject matter, the duration, the categories of data, subprocessors, security measures, breach notice, and deletion or return.
3. If a party is named only as "the Company", write the name as it appears and mark the legal name not stated.
4. Check that a present mark has a quote from the paste. A missing item stays missing. Do not fill it from a standard clause.
5. Validate the checklist against the paste. Do not say the agreement is safe to sign.

## Example

User: The paste names Northwind LLC as processor and Ada Quinn as controller. It lists "support tickets" as the data and says copies are deleted on request. Breach notice and subprocessors are not in the paste.

Agent: Parties, data categories, and deletion are present with those quotes. Breach notice and subprocessors are missing. This is not legal advice, and the missing breach notice is not filled in.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide. It does not tell the user to sign.
