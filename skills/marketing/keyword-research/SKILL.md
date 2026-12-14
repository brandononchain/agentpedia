---
name: keyword-research
description: >-
  Discover keyword opportunities, evaluate metrics and SERPs, and save/tag
  promising terms. Use when the user asks for a keyword research.
license: MIT
metadata:
  category: marketing
  subshelf: social
  tags: keyword, research, marketing
  added: "2026-12-14"
  featured: false
  source: import
  author: Ben Senescu
  authorUrl: "https://github.com/every-app"
  authorKind: organization
  curator: Brandon
  upstream: every-app/open-seo
  upstreamCommit: e00d5d6a1d06842a056f7cb75c858d6cc7c7c6e9
  upstreamPath: .agents/skills/keyword-research/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Ben Senescu
---

# Keyword research

Do this one job: a keyword research. Adapted from `every-app/open-seo` at commit `e00d5d6a1d06` (MIT). Copyright (c) 2026 Ben Senescu

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. Call research_keywords for exploratory seeds. Use bulk calls when possible.
3. Use get_keyword_metrics to hydrate a fixed keyword list — or the striking-distance queries from step 1 — with volume, KD, and intent before prioritizing.
4. Use get_ranked_keywords when the user provides a domain/page and wants opportunities based on current rankings, near-misses, or competitor-owned terms.
5. Remove irrelevant, duplicate, branded-only, and off-intent terms.
6. Prioritize by practical opportunity, not volume alone:
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a keyword research from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short keyword research that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
