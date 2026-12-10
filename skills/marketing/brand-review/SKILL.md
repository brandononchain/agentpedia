---
name: brand-review
description: >-
  Reviews a draft against a voice guide and term list the user supplies, and
  flags lines that break those rules. Use when the user asks to check a post
  or page before anyone publishes it. It does not invent a claim or post the
  copy.
license: Apache-2.0
metadata:
  category: marketing
  subshelf: social
  tags: brand, review, marketing
  added: "2026-12-09"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25
  upstreamPath: marketing/skills/brand-review/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Brand review

Do this one job: a review of one draft against a voice guide the user pasted. Adapted from `anthropics/knowledge-work-plugins` at commit `ac1fedc80c31` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the draft and the voice guide. The guide needs the voice words, terms to use, and terms to avoid, if the user has them. If the guide is missing, ask. Do not invent a brand voice.
2. Quote each line that breaks a rule in the guide. Name the rule. Offer a replacement that uses only claims present in the draft or in a product-fact list the user also pasted.
3. Flag a number, a customer name, or a superlative that is not in the draft's source notes. Do not add social proof to fix the line.
4. If the user pasted required disclaimers, say which ones are missing. If they pasted none, disclaimer coverage is unknown.
5. Do not publish the draft and do not send it.
6. Validate the review: every flag cites a guide rule or a missing source note, and every replacement claim traces to the user.

## Example

User: Guide says avoid "blazing fast" and use "listed". Draft: "Our catalog is blazing fast and trusted by 10,000 teams." No customer count was supplied. Do not post.

Agent: Flags "blazing fast" because the guide says avoid it, and flags "10,000 teams" because no source note states it. The replacement uses "listed" and drops the count. Nothing is posted.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent a feature, a metric, or a customer. It does not give legal advice.
