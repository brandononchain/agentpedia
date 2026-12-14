---
name: customer-research
description: >-
  Multi-source research on a customer question or topic with source attribution.
  Use when a customer asks something the user need to look up, investigating
  whether a bug has been reported before, checking what was previously told to a
  specific account, or gathering background before drafting a response
license: Apache-2.0
metadata:
  category: research-methods
  subshelf: study-plans
  tags: customer, research, research
  added: "2026-12-14"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25
  upstreamPath: customer-support/skills/customer-research/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Customer research

Do this one job: a customer research. Adapted from `anthropics/knowledge-work-plugins` at commit `ac1fedc80c31` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. Customer question: Something a customer has asked that needs an answer (e.g., "Does our product support SSO with Okta?")
3. Issue investigation: Background on a reported problem (e.g., "Has this bug been reported before? What's the known workaround?")
4. Account context: History with a specific customer (e.g., "What did we tell Acme Corp last time they asked about this?")
5. Topic research: General topic relevant to support work (e.g., "Best practices for webhook retry logic")
6. Is this a factual question with a definitive answer?
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a customer research from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short customer research that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
