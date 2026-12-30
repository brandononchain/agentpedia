---
name: sms
description: >-
  Drafts an SMS or WhatsApp marketing message from the offer, audience, and
  opt-out facts the user supplies. Use when the user asks for a cart reminder,
  a win-back text, or a short promo message that should not be sent.
license: MIT
metadata:
  category: marketing
  subshelf: social
  tags: sms, whatsapp, copy
  added: "2026-12-30"
  featured: false
  source: import
  author: Corey Haines
  authorUrl: "https://github.com/coreyhaines31"
  authorKind: person
  curator: Brandon
  upstream: coreyhaines31/marketingskills
  upstreamCommit: 47035bbd89c1b472dc54c011189d234d68e9c234
  upstreamPath: skills/sms/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Corey Haines
---

# SMS

Do this one job: draft one SMS or WhatsApp message from the offer the user supplied. Adapted from `coreyhaines31/marketingskills` at commit `47035bbd89c1` (MIT). Copyright (c) 2025 Corey Haines.

## Steps

1. Confirm the channel, the audience, the offer, and whether the user said the recipients opted in. If the offer or the opt-in fact is missing, ask. Do not invent a discount, a deadline, or a consent record.
2. Draft one short message: sender name if supplied, the offer, one action, and one URL if the user supplied it. Stay inside a length the user stated.
3. If the user asked for a promotional message, include the opt-out line they supplied, or "Reply STOP to opt out" when they asked for a standard US promo draft. Do not claim the message is legally compliant.
4. Do not send, schedule, or upload a list. Show the draft and wait.
5. If the user asked whether texting is appropriate, answer from the facts they supplied. If consent, geography, or registration was not stated, mark that check unknown.
6. Validate the draft: every claim traces to the user, the opt-out line is present when requested, and nothing was sent.

## Example

User: Draft one SMS. Brand: Northline. Offer: Team plan is 40 USD per seat. URL: https://example.com/team. Recipients opted in. Do not send.

Agent: The draft names Northline, states 40 USD per seat, includes the supplied URL, and ends with Reply STOP to opt out. Nothing is sent. No open-rate claim is added.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent consent, prices, or performance numbers. It is not legal advice, and it does not send a message.
