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

1. Record the supplied URL or HTML, the expected page type, and the pages in scope.
2. Check the HTTP status and final URL. Read `robots.txt` for crawler rules that cover the page and its assets. Check whether the relevant sitemap lists the intended URL.
3. Inspect the robots meta tag and the `X-Robots-Tag` response header for `noindex`. Compare the canonical URL with the intended index URL. Use only the evidence available for each check.
4. Review the title, description, main heading, heading order, important internal links, and structured data. Check whether each item matches the page.
5. For each finding, give its impact, the URL, the evidence, and one way to verify the fix. Order the findings by impact. Label unavailable checks as unknown.
6. Validate the report against the supplied material. Keep facts and estimates distinct.

## Example

User: Audit the supplied HTML for https://example.com/services. It includes an H1 of “Services” and a canonical link to https://example.com/.

Agent:

- **Finding:** The services page points to the home page as its canonical URL. If the services page should appear in search, this could keep it from being indexed separately.
- **Evidence:** The HTML for https://example.com/services sets the canonical to `https://example.com/`.
- **Verify the fix:** Confirm the intended index URL. If it is the services page, fetch that page after the fix and check that its canonical points to itself.
- **Heading:** The H1 “Services” matches the page topic.
- **Unknown:** HTTP status, response headers, `robots.txt`, and sitemap coverage. The user supplied HTML only.

## Boundaries

Use the supplied site and scope. Report findings and suggested fixes. Make edits or publish only with the user’s permission.
