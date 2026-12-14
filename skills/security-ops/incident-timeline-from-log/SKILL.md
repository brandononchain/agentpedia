---
name: incident-timeline-from-log
description: >-
  Builds an incident timeline from events the user already logged. Use when the
  user asks to order incident facts before a postmortem.
license: Apache-2.0
metadata:
  category: security-ops
  subshelf: incidents
  tags: incident, timeline, from, security-ops
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Incident timeline from log

Builds an incident timeline from events the user already logged.

## Steps

1. Order events by timestamps they supplied.
2. Separate facts from hypotheses they labeled.
3. List actions taken only when logged.
4. Do not invent a root cause.
5. End with timeline ready or gaps.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: 10:01 alert CPU. 10:05 page ack. 10:20 rollback. Hypothesis: bad deploy. Fact: version 1.4→1.3.

Agent: 10:01 alert. 10:05 ack. 10:20 rollback 1.4→1.3. Hypothesis (user): bad deploy. Timeline ready.

## Boundaries

Do not page anyone or change production.
