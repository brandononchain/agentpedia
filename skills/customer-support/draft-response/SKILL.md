---
name: draft-response
description: >-
  Draft a professional customer-facing response tailored to the situation and
  relationship. Use when answering a product question, responding to an
  escalation or outage, delivering bad news like a delay or won't-fix, declining
  a feature request, or replying to a billing issue
license: Apache-2.0
metadata:
  category: customer-support
  subshelf: triage
  tags: draft, response, customer
  added: "2026-12-14"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25
  upstreamPath: customer-support/skills/draft-response/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Draft response

Do this one job: a draft response. Adapted from `anthropics/knowledge-work-plugins` at commit `ac1fedc80c31` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. Lead with empathy: Acknowledge the customer's situation before jumping to solutions
3. Be direct: Get to the point — customers are busy. Bottom-line-up-front.
4. Be honest: Never overpromise, never mislead, never hide bad news in jargon
5. Be specific: Use concrete details, timelines, and names — avoid vague language
6. Own it: Take responsibility when appropriate. "We" not "the system" or "the process"
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a draft response from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short draft response that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
