---
name: threat-model-analyst
description: >-
  Full STRIDE-A threat model analysis and incremental update skill for
  repositories and systems. Supports two modes: (1) Single analysis — full
  STRIDE-A threat model of a repository, producing architecture overviews, DFD
  diagrams, STRIDE-A analysis, prioritized findings, and executive assessments.
  (2) Incremental. Use when the user asks for a threat model analyst.
license: MIT
metadata:
  category: security-ops
  subshelf: threats
  tags: threat, model, analyst, security
  added: "2026-12-14"
  featured: false
  source: import
  author: "GitHub, Inc."
  authorUrl: "https://github.com/github"
  authorKind: organization
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: 230ca89f0670b8a598e2f7509236498704e4830c
  upstreamPath: skills/threat-model-analyst/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# Threat model analyst

Do this one job: a threat model analyst. Adapted from `github/awesome-copilot` at commit `230ca89f0670` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. Action words: "update", "refresh", "re-run", "incremental", "what changed", "since last analysis"
3. AND a baseline report folder is identified (either explicitly named or auto-detected as the most recent threat-model- folder with a threat-inventory.json)
4. OR the user explicitly provides a baseline report folder + a target commit/HEAD
5. "Update the threat model using threat-model-20260309-174425 as the baseline"
6. "Run an incremental threat model analysis"
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a threat model analyst from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short threat model analyst that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
