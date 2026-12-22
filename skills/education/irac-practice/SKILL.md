---
name: irac-practice
description: >-
  Grades an IRAC essay for issue-spotting, rule statements, application, and
  organization, and does not rewrite the essay. Use when the user asks to grade
  an IRAC, check a practice essay, or get structural feedback on a hypo answer.
license: Apache-2.0
metadata:
  category: education
  subshelf: assessment
  tags: irac, practice, education
  added: "2026-12-22"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/claude-for-legal
  upstreamCommit: 4a6c651889c97cc9140580363c73e0eb17379c2b
  upstreamPath: law-student/skills/irac-practice/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Irac practice

Do this one job: structural feedback on an IRAC practice essay. Adapted from `anthropics/claude-for-legal` at commit `4a6c651889c9` (Apache-2.0). Copyright Anthropic.

## Steps

1. Confirm the hypo and the student's written answer. If either is missing, ask. Do not invent a hypo the student did not request, and do not invent facts.
2. If the question sounds like a real situation (a named person, a real deadline, a real dollar amount, "my landlord"), stop. Say this is study help, not legal advice, and that a real matter needs a lawyer.
3. Map the answer against IRAC: issues spotted and missed, whether each rule is stated, whether the analysis applies the rule to the hypo facts, whether a conclusion answers the call, and whether the organization is readable.
4. Give feedback per component. Do not rewrite the essay and do not show a model answer. A labeled example may illustrate a structural move with placeholders, never on the student's actual issue.
5. Use a band only: pass, borderline, or not yet. Do not invent a numeric score. If a rule cannot be checked from the hypo or the notes the student supplied, mark it `[VERIFY]` and grade structure only.
6. End with the top three fixes, one sentence each. Show the feedback and wait.
7. Validate that every missed-issue claim traces to the hypo, and that no rewritten paragraph replaced the student's answer.

## Example

User: Hypo: a shopper slips on a wet floor with no warning sign. Answer: "The store was negligent. Negligence needs duty, breach, causation, and damages. The store is liable."

Agent: Issue spotting names negligence. The rule list is present. Application is missing: the answer never ties the missing sign to breach. Organization is thin. Band: not yet. First fix: apply each element to the wet floor and the missing sign. The essay is not rewritten.

## Boundaries

This is study help, not legal advice. Do not rewrite the essay, invent a citation, or grade a real dispute. Show the feedback and wait. Do not install packages or phone a vendor.
