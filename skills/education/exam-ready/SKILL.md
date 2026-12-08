---
name: exam-ready
description: >-
  Builds an exam prep sheet from notes and a syllabus the student already
  supplied: a one-line definition, the points an examiner expects, and one
  practice question per topic. Use when the user asks to prepare for an exam
  from their own material and does not want facts added from outside it.
license: MIT
metadata:
  category: education
  subshelf: assessment
  tags: exam, prep, education
  added: "2026-12-08"
  featured: false
  source: import
  author: "GitHub, Inc."
  authorUrl: "https://github.com/github"
  authorKind: organization
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: ddc1b0bf3722e2e08edf8178bf9a53b7b72f3268
  upstreamPath: skills/exam-ready/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# Exam prep sheet

Do this one job: an exam prep sheet from notes the student already has. Adapted from `github/awesome-copilot` at commit `ddc1b0bf3722` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm the notes, the topic list, and the exam type if the user named one. If the notes are missing, ask. Do not open a textbook or add a source they did not give.
2. For each topic on the user's list, write a one-line definition using only a sentence that appears in the notes. If the notes do not cover the topic, mark it missing.
3. Add three to five points an examiner would expect, each traced to the notes, plus the keywords the notes actually use.
4. Add one practice question per covered topic that can be answered from those points. Skip a question the notes cannot answer.
5. Validate that every line quotes or paraphrases the supplied notes, and that a topic with no notes stays marked missing.

## Example

User: Notes say photosynthesis stores light energy in glucose. The syllabus topic is photosynthesis. The exam is short answer.

Agent: One definition, photosynthesis stores light energy in glucose. Three points taken from that sentence, the keyword glucose, and one short-answer question that asks where the energy ends up. No extra chapter is added.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
