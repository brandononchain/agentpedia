---
name: kb-article
description: >-
  Draft a knowledge base article from a resolved issue or common question. Use
  when a ticket resolution is worth documenting for self-service, the same
  question keeps coming up, a workaround needs to be published, or a known issue
  should be communicated to customers
license: Apache-2.0
metadata:
  category: customer-support
  subshelf: triage
  tags: kb, article, customer
  added: "2026-12-14"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25
  upstreamPath: customer-support/skills/kb-article/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Kb article

Do this one job: a kb article. Adapted from `anthropics/knowledge-work-plugins` at commit `ac1fedc80c31` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. "Want me to check if a similar article already exists in your ~~knowledge base?"
3. "Should I adjust the technical depth for a different audience?"
4. "Want me to draft a companion article (e.g., a how-to to go with this troubleshooting guide)?"
5. "Should I create an internal-only version with additional technical detail?"
6. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a kb article from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short kb article that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
