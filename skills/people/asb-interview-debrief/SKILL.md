---
name: asb-interview-debrief
description: >-
  Turns notes from one customer conversation into a debrief mapped to the
  numbered questions the user supplied. Use when the user has a transcript or
  notes and that question list. It does not score the person and it does not
  run the interview.
license: CC-BY-4.0
metadata:
  category: people
  subshelf: interviews
  tags: asb, interview, debrief, people
  added: "2026-12-01"
  featured: false
  source: import
  author: Jason Cohen
  authorUrl: "https://github.com/asmartbear"
  authorKind: person
  curator: Brandon
  upstream: asmartbear/asb-skills
  upstreamCommit: fe5c300fb92a36e541ff059ff89e9fe2085c1a88
  upstreamPath: .claude/skills/asb-interview-debrief/SKILL.md
  upstreamLicense: CC-BY-4.0
  copyright: Copyright Jason Cohen
---

# Asb interview debrief

Do this one job: an interview debrief. Adapted from `asmartbear/asb-skills` at commit `fe5c300fb92a` (CC-BY-4.0). Copyright Jason Cohen

## Steps

1. Confirm the notes from one conversation and the numbered question list. Ask when either is missing. Do not debrief a person who is not in the notes.
2. Record the date and who the person is only when the notes say so. Otherwise write "not stated".
3. For each question, write a short answer only when the notes contain it. Keep a short quote when the user included those words.
4. When a question was not asked, mark it skipped. Do not infer the answer.
5. Do not score the person, and do not turn one conversation into a market size or a hiring decision.
6. Show the debrief and wait.
7. Validate the draft against that list: every answer traces to the notes, and every skipped question stays skipped.

## Example

User: Q1, what did you try last time this broke? Q2, what did it cost? Notes: they said "we restarted the job by hand." Q2 was not asked. The call was 2 March with Priya, a support lead.

Agent: Date 2 March. Person: Priya, support lead, as the notes say. Q1: they restarted the job by hand. Quote: "we restarted the job by hand." Q2: skipped, not asked. No score and no market conclusion.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
