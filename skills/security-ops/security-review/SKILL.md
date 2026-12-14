---
name: security-review
description: >-
  AI-powered codebase security scanner that reasons about code like a security
  researcher — tracing data flows, understanding component interactions, and
  catching vulnerabilities that pattern-matching tools miss. Use this skill when
  asked to scan code for security vulnerabilities, find bugs, check for SQL
  injection.
license: MIT
metadata:
  category: security-ops
  subshelf: threats
  tags: security, review, security
  added: "2026-12-14"
  featured: false
  source: import
  author: "GitHub, Inc."
  authorUrl: "https://github.com/github"
  authorKind: organization
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: 230ca89f0670b8a598e2f7509236498704e4830c
  upstreamPath: skills/security-review/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# Security review

Do this one job: a security review. Adapted from `github/awesome-copilot` at commit `230ca89f0670` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. Always produce a findings summary table first (counts by severity)
3. Never auto-apply any patch — present patches for human review only
4. Always include a confidence rating per finding (High / Medium / Low)
5. Group findings by category, not by file
6. Be specific — include file path, line number, and the exact vulnerable code snippet
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a security review from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short security review that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
