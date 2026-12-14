---
name: postmortem-outline
description: >-
  Outlines a postmortem from timeline and impact facts the user supplies. Use
  when the user asks for a postmortem structure after an incident.
license: Apache-2.0
metadata:
  category: security-ops
  subshelf: incidents
  tags: postmortem, outline, security-ops
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Postmortem outline

Outlines a postmortem from timeline and impact facts the user supplies.

## Steps

1. Fill summary, impact, timeline, and action items only from their facts.
2. Keep root cause as unknown unless they stated one.
3. Action items need owners they named.
4. Blameless tone; no invented mistakes.
5. End with outline ready.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Impact: checkout 22 min down. Timeline as prior. Action: add canary (owner DevEx). Root cause unknown.

Agent: Summary/impact 22 min checkout. Timeline linked. Root cause unknown. Action: canary — DevEx. Outline ready.

## Boundaries

Do not publish the postmortem or assign blame.
