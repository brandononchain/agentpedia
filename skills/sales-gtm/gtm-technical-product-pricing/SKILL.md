---
name: gtm-technical-product-pricing
description: >-
  Writes a pricing note for a technical product from the price, cost, and
  motion the user already stated. Use when the user is choosing seat-based,
  usage-based, or outcome-based pricing, or checking whether a stated price
  sits far from a stated alternative cost.
license: MIT
metadata:
  category: sales-gtm
  subshelf: discovery
  tags: pricing, gtm, sales
  added: "2026-12-07"
  featured: false
  source: import
  author: Smit Patel
  authorUrl: "https://github.com/github"
  authorKind: organization
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: 8d5f0a6ce22af2bf95525d1a547fc59793f5cf9e
  upstreamPath: skills/gtm-technical-product-pricing/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# Technical product pricing

Do this one job: a pricing note for one technical product. Adapted from `github/awesome-copilot` at commit `8d5f0a6ce22a` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm the product type, the current price, how long that price has stood, the motion (self-serve, sales-assisted, enterprise, or hybrid), the marginal cost, and any alternative cost the user stated. Ask for a missing price. Do not invent one.
2. Pick a model only as a comparison, not as a decision the user already made. Seat-based fits value that scales with people. Usage-based fits value that scales with units when the user said marginal cost matters. Outcome-based fits a result the user can count. Say which of those the user actually described.
3. If the user supplied both an alternative cost and a price, report alternative cost divided by price and show both inputs. If either number is missing, leave the ratio unknown.
4. Note a stated risk the user named, such as a bill the buyer cannot predict or seats that do not match value. Do not add a risk they did not name.
5. Do not tell the user to raise or cut the price. Show the comparison and wait.
6. Validate the note: every number traces to the user, and missing inputs stay unknown.

## Example

User: Developer API. Price is 2 cents per call and has been that since launch. Motion is self-serve. Marginal cost is about 0.4 cents per call. The buyer alternative is an engineer spending two weeks, which the user priced at 8000 dollars, for customers who make 100000 calls a year. No seat price.

Agent: The note treats the stated model as usage-based. Annual price at the stated volume is 2000 dollars. The ratio is 8000/2000. No seat price is invented, and the note does not say to change the 2 cents.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent prices, savings, customers, or files the user did not provide.
