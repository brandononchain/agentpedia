---
name: handbook-updates
description: >-
  Diffs a proposed employee-handbook change against the current section and
  flags cross-references and state supplements the user supplied. Use when the
  user asks to update a handbook, insert a policy, or check ripple effects of
  a handbook change.
license: Apache-2.0
metadata:
  category: people
  subshelf: roles
  tags: handbook, updates, people
  added: "2026-12-21"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/claude-for-legal
  upstreamCommit: 4a6c651889c97cc9140580363c73e0eb17379c2b
  upstreamPath: employment-legal/skills/handbook-updates/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Handbook updates

Do this one job: a handbook-change note from the current text and the proposed text. Adapted from `anthropics/claude-for-legal` at commit `4a6c651889c9` (Apache-2.0). Copyright Anthropic.

## Steps

1. Confirm the current handbook section, the proposed language, and the reason the user gave. If either text is missing, ask. Do not invent a policy.
2. Show a short diff of the old language and the new language. Keep the user's wording.
3. Search the handbook excerpts the user supplied for cross-references to the changed section, defined terms, and state supplements. Flag a reference that no longer matches. If the rest of the handbook was not supplied, say that search is incomplete.
4. If the change reduces a benefit the old text promised, flag that as a risk for HR or counsel to review. Do not decide whether the change is allowed.
5. List what still needs a person: cross-references, supplements, version date, and any acknowledgment step the user named.
6. Validate that every quoted line appears in the supplied texts, and that a missing handbook section stays labeled unknown.

## Example

User: Current PTO section says employees accrue 10 days. Proposed text says 8 days. The leave policy says "see the PTO policy for accrual." No state supplement was pasted.

Agent: Diff shows 10 days replaced by 8 days. Flags the leave-policy cross-reference. Flags the benefit reduction for HR or counsel. State-supplement impact stays unknown because none was supplied. Does not approve the change.

## Boundaries

This is not legal advice and it does not approve a handbook change. Do not invent a statute, a state rule, or a missing section. Show the note and wait. Do not install packages or phone a vendor.
