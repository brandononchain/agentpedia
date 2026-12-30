---
name: site-architecture
description: >-
  Plans a website hierarchy, navigation, and URL pattern from the pages and
  goals the user supplies. Use when the user asks which pages a site needs,
  where a page belongs, or how to restructure an existing sitemap.
license: MIT
metadata:
  category: marketing
  subshelf: social
  tags: architecture, navigation, urls
  added: "2026-12-30"
  featured: false
  source: import
  author: Corey Haines
  authorUrl: "https://github.com/coreyhaines31"
  authorKind: person
  curator: Brandon
  upstream: coreyhaines31/marketingskills
  upstreamCommit: 47035bbd89c1b472dc54c011189d234d68e9c234
  upstreamPath: skills/site-architecture/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Corey Haines
---

# Site architecture

Do this one job: draft one page hierarchy and URL plan from the site facts the user supplied. Adapted from `coreyhaines31/marketingskills` at commit `47035bbd89c1` (MIT). Copyright (c) 2025 Corey Haines.

## Steps

1. Confirm whether this is a new site or a restructure, the audience, the site goal, and the pages already named. If the goal or the page list is missing, ask. Do not invent a traffic number or a conversion rate.
2. Group the named pages into a shallow hierarchy. Keep important pages within a short path from the home page. Do not add a section the user did not ask for.
3. Propose URL paths that match that hierarchy: lowercase, hyphens, and one trailing-slash policy. Keep any existing URL the user said must be preserved, and list a redirect only when the old path was supplied.
4. Draft the primary navigation from the top level only. Leave a page out of the nav when the user said it is secondary.
5. Note internal links that the hierarchy implies, such as a feature page linking back to pricing. Do not invent pages to fill a template.
6. Validate the plan: every page in the tree was named or clearly implied by a named section, every preserved URL is unchanged, and no metric is claimed.

## Example

User: New marketing site. Pages: Home, Features, Pricing, Blog, Docs. Keep `/pricing`. Goal is to explain the product.

Agent: The tree is Home, then Features, Pricing, Blog, and Docs. Pricing stays `/pricing`. Feature URLs use `/features/` plus a hyphenated name once those names are supplied. No blog traffic figure is added.

## Boundaries

Do not publish the result, send it, or delete anything. Show the plan and wait. Do not install packages or phone a vendor. This skill does not invent pages, rankings, or analytics. It does not change a live site.
