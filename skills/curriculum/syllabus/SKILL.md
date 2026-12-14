---
name: syllabus
description: >-
  Use when the user shares a course syllabus or outline and wants supplementary
  readings. Groups topics with topic_grouper.py, finds recent peer-reviewed
  papers and writes a .docx with summaries and discussion questions
license: MIT
metadata:
  category: curriculum
  subshelf: outlines
  tags: syllabus, curriculum
  added: "2026-12-14"
  featured: false
  source: import
  author: Alireza Rezvani
  authorUrl: "https://github.com/alirezarezvani"
  authorKind: person
  curator: Brandon
  upstream: alirezarezvani/claude-skills
  upstreamCommit: 40b19f35dbeb989f87fae219f700cbc7af635a61
  upstreamPath: research/syllabus/skills/syllabus/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Alireza Rezvani
---

# Syllabus

Do this one job: a syllabus. Adapted from `alirezarezvani/claude-skills` at commit `40b19f35dbeb` (MIT). Copyright (c) 2025 Alireza Rezvani

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. PDF: use PDF reader; extract text
3. DOCX: use pandoc or DOCX parser; extract text
4. Text/pasted: read directly
5. Image: use vision; extract text
6. Course title + instructor + term
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a syllabus from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short syllabus that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
