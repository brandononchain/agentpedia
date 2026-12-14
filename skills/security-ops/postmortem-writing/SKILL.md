---
name: postmortem-writing
description: >-
  Write effective blameless postmortems with root cause analysis, timelines, and
  action items. Use when conducting incident reviews, writing postmortem
  documents, or improving incident response processes
license: MIT
metadata:
  category: security-ops
  subshelf: threats
  tags: postmortem, writing, security
  added: "2026-12-14"
  featured: false
  source: import
  author: Seth Hobson
  authorUrl: "https://github.com/wshobson"
  authorKind: person
  curator: Brandon
  upstream: wshobson/agents
  upstreamCommit: 36715e2bc3094d584612ec4cf91d290bfb526ac8
  upstreamPath: plugins/incident-response/skills/postmortem-writing/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2024 Seth Hobson
---

# Postmortem writing

Do this one job: a postmortem writing. Adapted from `wshobson/agents` at commit `36715e2bc309` (MIT). Copyright (c) 2024 Seth Hobson

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. Customer-facing outages 15 minutes
3. Data loss or security incidents
4. Near-misses that could have been severe
5. Incidents requiring unusual intervention
6. Start immediately - Memory fades fast
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a postmortem writing from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short postmortem writing that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
