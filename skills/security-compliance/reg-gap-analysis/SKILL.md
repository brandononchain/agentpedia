---
name: reg-gap-analysis
description: >-
  Diffs regulatory text the user pastes against privacy-policy and practice
  notes they also supply, and lists gaps without inventing an owner or a date.
  Use when the user asks whether a pasted regulation changes current practice.
  This is not legal advice.
license: Apache-2.0
metadata:
  category: security-compliance
  subshelf: evidence
  tags: reg, gap, analysis, security
  added: "2026-12-24"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/claude-for-legal
  upstreamCommit: 4a6c651889c97cc9140580363c73e0eb17379c2b
  upstreamPath: privacy-legal/skills/reg-gap-analysis/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Regulation gap analysis

This is not legal advice. Do this one job: a gap list from regulatory text and practice notes the user supplied. Adapted from `anthropics/claude-for-legal` at commit `4a6c651889c9` (Apache-2.0). Copyright Anthropic.

## Steps

1. Confirm the regulatory text or requirement list, and the current policy or practice notes. If either is missing, ask. Do not look up a statute, invent a threshold, or read a local config file the user did not paste.
2. Restate the scope the user claimed: jurisdiction, sector, and any threshold they named. If applicability is not established by the notes, mark it unknown and do not conclude that the rule applies.
3. Extract requirements that appear in the pasted text. Quote the shortest span for each requirement.
4. Diff each requirement against the practice notes. Label it met, gap, or unknown. A gap needs a quote from the regulation and a missing or conflicting practice note.
5. Draft a remediation list with the gap, a suggested next check, and owner or date only when the user supplied them. Otherwise leave owner and date blank.
6. Validate that every quote appears in the paste, that no legal conclusion is stated as advice, and that the draft says it is not legal advice.

## Example

User: Paste: "A covered business must offer a deletion request channel." Practice note: "Users email support@examplecorp.com to delete an account." Jurisdiction not stated.

Agent: The deletion-channel requirement is quoted. The support email may meet it, pending confirmation that the channel is published. Applicability stays unknown because jurisdiction was not stated. Owner and date stay blank. The note says this is not legal advice.

## Boundaries

This is not legal advice and not a compliance certification. Do not file a document, email a regulator, or invent an owner. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent requirements, practices, or files the user did not provide.
