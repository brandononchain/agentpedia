---
name: email-sequence
description: >-
  Drafts a short email sequence with timing and an exit condition from the
  goal, audience, and offers the user supplies. Use when the user asks for an
  onboarding, nurture, win-back, or launch email series.
license: Apache-2.0
metadata:
  category: marketing
  subshelf: launches
  tags: email, sequence, marketing
  added: "2026-12-15"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: f25a35d97b8f776bae5361a19172c4d23b7694d6
  upstreamPath: marketing/skills/email-sequence/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Email sequence

Do this one job: a draft email sequence. Adapted from `anthropics/knowledge-work-plugins` at commit `f25a35d97b8f` (Apache-2.0). Copyright Anthropic.

## Steps

1. Confirm the sequence type, the goal, the audience, and any offer or link the user supplied. If the type or the goal is missing, ask. Do not invent an open rate, a testimonial, or a discount.
2. Use the count the user asked for. If they did not, draft three emails. Space them with the cadence the user named, or mark the gap unknown.
3. For each email, write one purpose, two subject lines that use only the offer the user named, a short body, and one ask. The ask is the link they gave, or a reply if they gave no link.
4. State the exit: stop the sequence when the person replies, or on the condition the user named.
5. Validate that every claim about the product or the audience is in the brief. Show the drafts and wait. Do not send them.

## Example

User: Onboarding for people who installed the linter. Goal: they run it on one repo. No discount. No link. Three emails, two days apart.

Agent: Email 1, day 0, purpose is the first run. Subjects use "run the linter on one repo" only. Ask is a reply. Email 2 on day 2 adds the command they can paste. Email 3 on day 4 closes the loop. Exit on reply. No open rate. Not sent.

## Boundaries

Do not send mail, buy a list, or claim a result the user did not measure. Do not invent a personal fact about a recipient. Show the draft and wait.
