---
name: legal-brief
description: >-
  Writes a legal work brief from the inbox items, contract requests, and
  incidents the user supplies. Use when the user asks for a daily legal scan,
  a topic brief, or an incident summary. This is not legal advice, and it does
  not search mail or a contract store on its own.
license: Apache-2.0
metadata:
  category: legal-contracts
  subshelf: clauses
  tags: brief, legal, scan
  added: "2026-12-31"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: cda82fc853026cda5cfac488ea6d931cf5c89859
  upstreamPath: legal/skills/brief/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Legal brief

Do this one job: write one legal work brief from the items the user supplied. Adapted from `anthropics/knowledge-work-plugins` at commit `cda82fc85302` (Apache-2.0). Copyright Anthropic.

This is not legal advice.

## Steps

1. Say this is not legal advice. Confirm the brief type: a daily scan, a topic brief, or an incident summary. If the source items are missing, ask. Do not open mail or a contract store.
2. Sort only the supplied items into contract requests, compliance questions, counterparty replies, and urgent flags. An item with no source stays out.
3. For each item, write one line: what arrived, who sent it if named, and what is still open. Do not add a legal conclusion.
4. Put urgent items first when the user marked them urgent. Do not invent a deadline.
5. Validate the brief: every line traces to a supplied item, and nothing was fetched from outside those notes.

## Example

User: Daily scan. Items: Northwind asked for a DPA review; finance asked whether a vendor clause allows subprocessors. Nothing marked urgent.

Agent: The brief lists the DPA review request and the subprocessor question. No deadline is added. This is not legal advice.

## Boundaries

Do not give legal advice, search systems the user did not paste, or invent an urgent flag. Show the brief and wait.
