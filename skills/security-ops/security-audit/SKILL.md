---
name: security-audit
description: >-
  Security guidance and vulnerability review for codebases, APIs, services, CLI
  tools, libraries, and daemons. Use for security questions, focused reviews,
  vulnerability research, security audits, pen tests, or the security review of
  one change (a diff, branch, merge request, or pull request, in a session or in
  CI). Use when the user asks for a security audit.
license: MIT
metadata:
  category: security-ops
  subshelf: threats
  tags: security, audit, security
  added: "2026-12-14"
  featured: false
  source: import
  author: "Cloudflare, Inc."
  authorUrl: "https://github.com/cloudflare"
  authorKind: organization
  curator: Brandon
  upstream: cloudflare/security-audit-skill
  upstreamCommit: b76cf16b6b6b9d386f37ca15dbc8b4d292c9a7f6
  upstreamPath: skills/security-audit/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright (c) 2025-2026 Cloudflare, Inc."
---

# Security audit

Do this one job: a security audit. Adapted from `cloudflare/security-audit-skill` at commit `b76cf16b6b6b` (MIT). Copyright (c) 2025-2026 Cloudflare, Inc.

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. The request is one change: diff review. With the baseline of the last unit review when one exists.
3. The request is a security question or a focused review: guidance mode. No audit files.
4. Add the dependency check when the repository has lockfiles. It is the one step that sends data out (public package names and versions): ask the user first. Add the dependency-parser step when advise.cjs lists it.
5. Skill directory: the absolute directory containing this SKILL.md.
6. Target: the absolute repository root under review.
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a security audit from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short security audit that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
