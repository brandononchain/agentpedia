---
name: seo-audit
description: >-
  Run a comprehensive SEO audit — keyword research, on-page analysis, content
  gaps, technical checks, and competitor comparison. Use when assessing a site's
  SEO health, when finding keyword opportunities and content gaps competitors
  own, or when the user need a prioritized action plan split into quick wins
  and.
license: Apache-2.0
metadata:
  category: marketing
  subshelf: social
  tags: seo, audit, marketing
  added: "2026-12-14"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25
  upstreamPath: marketing/skills/seo-audit/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Seo audit

Do this one job: a seo audit. Adapted from `anthropics/knowledge-work-plugins` at commit `ac1fedc80c31` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. Actions that take under 2 hours and have immediate impact
3. Examples: fix title tags, add meta descriptions, fix broken links, add alt text
4. Actions that require more effort but drive long-term growth
5. Examples: build a topic cluster, create a pillar page, launch a link-building campaign, overhaul site structure
6. What to do (specific and concrete)
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a seo audit from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short seo audit that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
