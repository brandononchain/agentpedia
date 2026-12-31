---
name: legal-response
description: >-
  Drafts a reply to a routine legal inquiry from the template and facts the
  user supplies, and flags a matter that should not use a template. Use when
  the user asks for a draft reply to an NDA request, a vendor question, or a
  data request. This is not legal advice, and it does not send the reply.
license: Apache-2.0
metadata:
  category: legal-contracts
  subshelf: clauses
  tags: legal, response, draft
  added: "2026-12-31"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: cda82fc853026cda5cfac488ea6d931cf5c89859
  upstreamPath: legal/skills/legal-response/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Legal response

Do this one job: draft one reply from the template and facts the user supplied. Adapted from `anthropics/knowledge-work-plugins` at commit `cda82fc85302` (Apache-2.0). Copyright Anthropic.

This is not legal advice.

## Steps

1. Say this is not legal advice. Confirm the inquiry type, the template, and the facts the user supplied. If the template is missing, ask. Do not invent a jurisdiction or a case number.
2. Stop and flag escalation when the paste is a subpoena, a litigation hold, a regulator demand, or anything the user marked as needing a lawyer. Do not draft a templated reply for those.
3. For a routine inquiry, fill the template with only the supplied facts: acknowledgment, reference, and any objection or preservation line the template already contains.
4. Leave a blank where a required fact is missing. Do not add a privilege claim or a legal conclusion the template and the user did not state.
5. Validate the draft: every filled field traces to the user or the template, escalation cases have no templated reply, and nothing was sent.

## Example

User: Template asks to acknowledge an NDA request and name the sender. Inquiry: Northwind asked for our standard NDA. No deadline stated. Not a subpoena.

Agent: The draft acknowledges Northwind's NDA request and leaves the deadline blank. It says this is not legal advice. Nothing is sent.

## Boundaries

Do not send the reply, give legal advice, or draft a templated answer to a subpoena or a hold notice. Show the draft and wait.
