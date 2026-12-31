---
name: meeting-briefing
description: >-
  Prepares a meeting briefing from the agenda, participants, and legal context
  the user supplies. Use when the user asks for a briefing before a contract
  negotiation, a board meeting, or a compliance review. This is not legal
  advice.
license: Apache-2.0
metadata:
  category: legal-contracts
  subshelf: clauses
  tags: meeting, briefing, legal
  added: "2026-12-31"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: cda82fc853026cda5cfac488ea6d931cf5c89859
  upstreamPath: legal/skills/meeting-briefing/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Meeting briefing

Do this one job: prepare one meeting briefing from the facts the user supplied. Adapted from `anthropics/knowledge-work-plugins` at commit `cda82fc85302` (Apache-2.0). Copyright Anthropic.

This is not legal advice.

## Steps

1. Say this is not legal advice. Confirm the meeting type, the participants, the agenda, and the user's role. If the agenda or the participants are missing, ask. Do not invent an attendee or a deal term.
2. Write a short purpose line from the user's words. List each participant with only the role the user stated.
3. Under each agenda item, note the open question and the document the user named. A missing document stays missing.
4. End with action items only when the user already named an owner or a next step. Do not assign work they did not mention.
5. Validate the briefing: every name and document appears in the supplied notes, and no legal conclusion was added.

## Example

User: Vendor call with Northwind. Agenda: data processing terms. I am observing. The DPA draft is attached. No decision yet.

Agent: The briefing names the vendor call, Northwind, the DPA agenda item, and the observer role. No decision is recorded. This is not legal advice.

## Boundaries

Do not give legal advice, invent a participant, or record a decision the notes do not contain. Show the briefing and wait.
