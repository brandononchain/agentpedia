---
name: incident-response
description: >-
  Run an incident response workflow — triage, communicate, and write postmortem.
  Trigger with "the user have an incident", "production is down", an alert that
  needs severity assessment, a status update mid-incident, or when writing a
  blameless postmortem after resolution.
license: Apache-2.0
metadata:
  category: security-ops
  subshelf: threats
  tags: incident, response, security
  added: "2026-12-14"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25
  upstreamPath: engineering/skills/incident-response/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Incident response

Do this one job: an incident response. Adapted from `anthropics/knowledge-work-plugins` at commit `ac1fedc80c31` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. Start writing immediately — Don't wait for complete information. Update as you learn more.
3. Keep updates factual — What we know, what we've done, what's next. No speculation.
4. Postmortems are blameless — Focus on systems and processes, not individuals.
5. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft an incident response from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short incident response that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
