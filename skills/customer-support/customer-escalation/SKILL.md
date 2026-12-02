---
name: customer-escalation
description: >-
  Writes an escalation brief from a support issue the user describes: who is
  affected, what was tried, and the ask. Use when a ticket needs engineering,
  product, or leadership and a normal reply is not enough.
license: Apache-2.0
metadata:
  category: customer-support
  subshelf: triage
  tags: escalation, support, ticket, customer
  added: "2026-12-02"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: 7c79abd1e3d642ae1c56c128d65c9e818d121c33
  upstreamPath: customer-support/skills/customer-escalation/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Customer escalation

Do this one job: a customer escalation brief. Adapted from `anthropics/knowledge-work-plugins` at commit `7c79abd1e3d6` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the issue, who is affected, how long it has waited, what was tried, and why it is leaving the normal queue. Ask for a missing fact instead of inventing it.
2. If the notes only show a how-to question or a known workaround the customer has not been given, say to handle it in support and stop. Do not write an escalation for that.
3. Mark breadth, depth, duration, and time pressure only from the notes. Leave revenue blank when the user did not state it.
4. Name the target the notes support: support escalation, engineering, product, security, or leadership. If the notes do not say, write "target not named."
5. For a bug, list reproduction steps only when the user supplied them, plus expected, actual, and environment. Missing steps stay missing.
6. Write the brief: one-line summary, severity only if the user ranked it, impact, what was tried, the ask, and the deadline if one was stated. Do not promise the customer a date they were not given.
7. Validate the draft against that list: every line traces to the notes, and the gaps stay labeled unknown.

## Example

User: Two agency accounts cannot export payroll after yesterday's deploy. Support resent the file format doc. Both still fail. No ARR figure. The engineer who shipped the deploy is Priya. Customer was told "looking" this morning. They want a fix before Friday payroll.

Agent: Target is engineering (Priya). Breadth is two named accounts. Revenue is unknown. Tried: the format doc, still failing. Ask: investigate the export after yesterday's deploy, with an update before Friday. The brief is not posted, and Friday is the customer's deadline, not a promise.

## Boundaries

Do not publish the result, send it, post it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. Do not promise a refund, a feature, or a ship date the user did not supply.
