---
name: schema
description: >-
  Drafts JSON-LD schema markup from facts that are already visible on a page.
  Use when the user asks to add, fix, or check schema for a product, article,
  organization, or breadcrumb page.
license: MIT
metadata:
  category: marketing
  subshelf: social
  tags: schema, json-ld, seo
  added: "2026-12-29"
  featured: false
  source: import
  author: Corey Haines
  authorUrl: "https://github.com/coreyhaines31"
  authorKind: person
  curator: Brandon
  upstream: coreyhaines31/marketingskills
  upstreamCommit: 47035bbd89c1b472dc54c011189d234d68e9c234
  upstreamPath: skills/schema/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Corey Haines
---

# Schema

Do this one job: draft one JSON-LD block that matches the page facts the user supplied. Adapted from `coreyhaines31/marketingskills` at commit `47035bbd89c1` (MIT). Copyright (c) 2025 Corey Haines.

## Steps

1. Confirm the page type, the visible facts, and any existing markup. If a required fact such as the name, URL, or headline is missing, ask. Do not invent a price, rating, author, or date.
2. Pick one schema type that matches the page: Organization, WebSite, Article, Product, BreadcrumbList, or another type the visible content actually supports. If the user asked for a search appearance, say whether that appearance depends on a consumer that currently supports it. Do not promise a rich result.
3. Write JSON-LD with `@context` set to `https://schema.org` and only the properties the supplied facts fill. Leave a recommended property out when the page does not show it.
4. Keep the markup aligned with the visible page. Do not mark up a review, offer, or FAQ answer that the page does not contain.
5. List the checks: required properties present, URLs fully qualified, dates in ISO 8601, and every marked-up claim visible on the page.
6. Validate the draft against that list. Show the JSON-LD and wait. Do not edit the site unless the user asks.

## Example

User: Product page for "Desk Lamp". Visible price is 48 USD, in stock. URL is `https://example.com/lamp`. No reviews are shown.

Agent: The draft is a Product with name Desk Lamp, url `https://example.com/lamp`, and an Offer of 48 USD, InStock. No aggregateRating is added, because the page shows no reviews. The draft does not claim a Google rich result.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, prices, or reviews the user did not provide. It does not run a live rich-results test.
