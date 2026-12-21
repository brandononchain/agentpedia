---
name: legal-writing
description: >-
  Gives structural feedback on a legal memo, brief, paper, or exam essay the
  student pasted, without rewriting the draft. Use when the user asks for
  feedback on a memo, a critique of a brief, or comments on a legal writing
  draft.
license: Apache-2.0
metadata:
  category: education
  subshelf: assessment
  tags: legal, writing, education
  added: "2026-12-21"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/claude-for-legal
  upstreamCommit: 4a6c651889c97cc9140580363c73e0eb17379c2b
  upstreamPath: law-student/skills/legal-writing/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Legal writing feedback

Do this one job: structural feedback on a legal writing draft the student already wrote. Adapted from `anthropics/claude-for-legal` at commit `4a6c651889c9` (Apache-2.0). Copyright Anthropic.

## Steps

1. Confirm the draft and, if supplied, the assignment prompt or rubric. If the draft is missing, ask. Do not invent facts, parties, or authorities.
2. If the draft is about a real dispute rather than a class assignment or hypothetical, stop. Say this is writing feedback, not legal advice.
3. Name the structural type: office memo, brief, paper, or exam essay. Say whether the draft follows that type.
4. Comment in this order: organization, analysis depth, then clarity. Point at the paragraph. Do not rewrite the paragraph.
5. Flag a rule statement as unverified when the draft or the student's outline does not support it. Do not silently replace the rule.
6. Give at most two labeled example sentences that show a structural move with placeholders, not the student's actual issue. If asked to rewrite, refuse and offer more specific comments instead.
7. End with the top three fixes, in priority order. Validate that every comment points at the pasted draft and that no new authority was added as if it were checked.

## Example

User: This memo states the rule, then lists facts, and never says why the rule applies. Give feedback. Do not rewrite it.

Agent: Names the draft as a memo. Points at the discussion paragraph that lists facts without linking them to a rule element. Suggests the student add that link in their own words. Does not supply a rewritten paragraph. No citation is added.

## Boundaries

This is writing practice, not legal advice, and not a professor's grade. Do not rewrite the draft or hand over a model answer. Do not invent a citation. Show the feedback and wait. Do not install packages or phone a vendor.
