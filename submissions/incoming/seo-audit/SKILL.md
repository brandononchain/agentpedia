---
name: seo-audit
description: >-
  Audits crawlability, indexing signals, and page metadata from supplied
  evidence. Use when the user asks for an SEO audit of a page or site.
license: MIT
metadata:
  category: web-research
  subshelf: briefs
  tags: seo, audit, web
  added: "2026-12-03"
  featured: false
  source: import
  author: Akii
  authorUrl: "https://github.com/akii-technologies-ltd"
  authorKind: organization
  curator: Brandon
  upstream: akii-technologies-ltd/akii-seo-ai-search-optimizer
  upstreamCommit: aed4de4e3beb80b812c82f628e5a40c36477f15c
  upstreamPath: skills/seo-audit/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Akii
---

# SEO audit

Adapted from the Akii SEO & AI Search Optimizer at commit `aed4de4e3beb` (MIT). Copyright (c) 2026 Akii.

## Steps

1. Record the supplied URL or HTML, the expected page type, and which pages the user wants checked.
2. Check the HTTP status, canonical URL, index directives, and crawl restrictions when evidence is available. Label unavailable checks as unknown.
3. Review the title, description, main heading, important internal links, and structured data. Check whether each item matches the page.
4. Return the URL and evidence for each finding, ordered by which issue to fix first. Include one way to verify each proposed fix.
5. Validate the report against the supplied material. Keep facts and estimates distinct.

## Example

User: Audit this HTML for https://example.com/services. It includes a services heading and a canonical link to the home page.

Agent: Flags the canonical mismatch for review and quotes the exact canonical URL. It records server status and crawler access as unknown until those checks can be run.

## Boundaries

Use the supplied site and scope. Report findings and suggested fixes. Make edits or publish only with the user’s permission.
