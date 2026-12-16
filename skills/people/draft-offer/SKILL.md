---
name: draft-offer
description: >-
  Drafts an offer letter from the role, start date, and pay figures the user
  already wrote down. Use when a hiring manager wants the letter text and does
  not want a number, a benefit, or a legal conclusion invented.
license: Apache-2.0
metadata:
  category: people
  subshelf: roles
  tags: offer, hiring, people
  added: "2026-12-16"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: f25a35d97b8f776bae5361a19172c4d23b7694d6
  upstreamPath: human-resources/skills/draft-offer/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Draft offer

Do this one job: an offer letter from terms the user supplied. Adapted from `anthropics/knowledge-work-plugins` at commit `f25a35d97b8f` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the role, the candidate label the user used, the start date, and each pay figure they wrote down. If the role or the base figure is missing, ask. Do not look the person up.
2. Write the letter with only those figures: base, equity, signing, and bonus, each on its own line. Leave a blank where the user did not give a number.
3. State the start date, the manager, and the location only when the user stated them. Do not add a benefit, a band, or a negotiation tip.
4. Say the draft is not legal advice and not a decision to hire. Do not recommend accepting or changing the offer.
5. Validate that every number in the letter matches a figure the user wrote. Show the draft and wait. Do not send it.

## Example

User: Role: support lead. Candidate: Alex. Base: 90000. Start: 2026-01-06. No equity, no bonus, no location.

Agent: The letter offers Alex the support lead role at a base of 90000, starting 2026-01-06. Equity, bonus, and location are blank. It says this is not legal advice. The letter is not sent.

## Boundaries

Do not send the letter, publish it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent pay, benefits, or a legal conclusion.
