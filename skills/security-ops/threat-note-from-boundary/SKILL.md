---
name: threat-note-from-boundary
description: >-
  Writes a threat note from a system boundary and assets the user describes. Use
  when the user asks what to worry about before a design review.
license: Apache-2.0
metadata:
  category: security-ops
  subshelf: threats
  tags: threat, note, from, security-ops
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Threat note from boundary

Writes a threat note from a system boundary and assets the user describes.

## Steps

1. Restate trust boundaries and assets they named.
2. List threat categories tied to those assets without writing exploit steps.
3. Mark unstated attackers as unknown.
4. Point to controls they already have when named.
5. End with note ready for review.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Public web app, user PII in DB, admin VPN only. Want STRIDE-style notes without exploits.

Agent: Assets: PII DB; admin path via VPN. Notes: spoofing on public auth, tampering on inputs, info disclosure of PII, elevation on admin. Exploit steps omitted. Note ready.

## Boundaries

Do not produce exploit code or scan a live system.
