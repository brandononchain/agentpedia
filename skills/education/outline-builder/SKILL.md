---
name: outline-builder
description: >-
  Builds a course-outline scaffold from a syllabus and notes the student
  already supplied, and leaves a gap wherever those sources do not state a
  rule. Use when the user asks to outline a subject or extend an existing
  outline from class materials.
license: Apache-2.0
metadata:
  category: education
  subshelf: lessons
  tags: outline, builder, education
  added: "2026-12-21"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/claude-for-legal
  upstreamCommit: 4a6c651889c97cc9140580363c73e0eb17379c2b
  upstreamPath: law-student/skills/outline-builder/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Outline builder

Do this one job: a course-outline scaffold from materials the student already has. Adapted from `anthropics/claude-for-legal` at commit `4a6c651889c9` (Apache-2.0). Copyright Anthropic.

## Steps

1. Confirm the syllabus or topic list, any existing outline, and the notes or casebook excerpts the student pasted. If the topic list is missing, ask. Do not invent a syllabus.
2. Match the existing outline's headings and depth when one was supplied. Otherwise use the syllabus order: major topic, subtopic, rule slot, case slot.
3. Write the scaffold only. Put a heading and an empty rule or case slot where the sources have not yet filled it.
4. Copy a rule or holding into a slot only when that sentence appears in the pasted notes, casebook excerpt, or case brief. Quote or closely paraphrase that source.
5. Mark every unfilled slot `[GAP — fill from class notes]`. Ask one question that points the student back to the notes. Do not fill the gap from outside knowledge.
6. If a pasted rule contradicts another pasted note, quote both lines and ask which one the student wants to keep. Do not pick a winner from outside the paste.
7. Validate that every filled rule traces to a supplied source, and that every missing source stays marked as a gap.

## Example

User: Syllabus topics are offer and acceptance. Notes say an offer is a promise that invites acceptance. No case name is in the notes.

Agent: Headings for offer and acceptance. The offer slot holds the sentence from the notes. The case slot under offer stays `[GAP — fill from class notes]`. Acceptance stays a heading with a gap, because the notes did not define it.

## Boundaries

This is study help, not legal advice. Do not write a finished outline the student did not supply. Do not invent a case, a citation, or a rule. Show the scaffold and wait. Do not install packages or phone a vendor.
