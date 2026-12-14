---
name: content-creation
description: >-
  Draft marketing content across channels — blog posts, social media, email
  newsletters, landing pages, press releases, and case studies. Use when writing
  any marketing content, when the user need channel-specific formatting, SEO-
  optimized copy, headline options, or calls to action
license: Apache-2.0
metadata:
  category: marketing
  subshelf: social
  tags: content, creation, marketing
  added: "2026-12-14"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25
  upstreamPath: marketing/skills/content-creation/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Content creation

Do this one job: a content creation. Adapted from `anthropics/knowledge-work-plugins` at commit `ac1fedc80c31` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. Headline — clear, benefit-driven, includes primary keyword (aim for 60 characters or less for SEO)
3. Introduction (100-150 words) — hook the reader with a question, statistic, bold claim, or relatable scenario. State what the post will cover. Include primary keyword.
4. Body sections (3-5 sections) — each with a descriptive subheading (H2). Use H3 for subsections. One core idea per section with supporting evidence, examples, or data.
5. Conclusion (75-100 words) — summarize key takeaways, reinforce the main message, include a call to action.
6. Meta description — under 160 characters, includes primary keyword, compels the click.
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a content creation from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short content creation that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
