---
name: exam-forecast
description: >-
  Surfaces patterns in past exams the student already supplied and weights
  review time from those patterns. Use when the user asks what a professor has
  emphasized before, or shares prior exams. It does not predict the upcoming
  exam and it does not add a topic the syllabus did not cover.
license: Apache-2.0
metadata:
  category: education
  subshelf: assessment
  tags: exam, forecast, education
  added: "2026-12-18"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/claude-for-legal
  upstreamCommit: 4a6c651889c97cc9140580363c73e0eb17379c2b
  upstreamPath: law-student/skills/exam-forecast/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Exam forecast

Count what past exams already show. A pattern from one exam is noise. The note is a weighting for review time, not a prediction of the next paper.

Adapted from `anthropics/claude-for-legal` at commit `4a6c651889c9` (Apache-2.0). Copyright Anthropic.

## Steps

1. Confirm the class, the past exams, and the current syllabus if the student supplied one. If no past exam is supplied, stop and ask. Do not invent a professor, a format, or a question.
2. For each past exam, record the format, the subjects covered, and the question style only from that exam. Count how many exams mention each subject.
3. If only one or two past exams are present, say the sample is too small for a pattern. List the subjects that appeared and do not call any of them likely.
4. Combine the counts with the syllabus only when the syllabus was supplied. A subject on the syllabus that never appeared on a past exam stays listed as covered, not as a forecast.
5. Validate that every count traces to a supplied exam, that a missing syllabus leaves coverage unknown, and that the note does not say what will be on the exam.

## Example

User: Two past exams. Exam A: four contracts questions, one torts question. Exam B: three contracts questions, two torts questions. The syllabus also lists remedies. No professor name.

Agent: Contracts appeared on both exams. Torts appeared on both. Remedies is on the syllabus and on neither past exam, so it stays covered and is not weighted up. Two exams is a small sample. The note does not predict the next paper.

## Boundaries

Do not grade a learner, invent a question, or publish the forecast. Show the draft and wait. This is study support from materials the student already has.
