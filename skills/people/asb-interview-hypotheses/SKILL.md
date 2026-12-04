---
name: asb-interview-hypotheses
description: >-
  Records the user's current guesses as numbered, falsifiable hypotheses
  mapped to goals they already wrote. Use when the user wants those guesses
  written down before customer interviews. It does not write the questions and
  it does not decide which guess is true.
license: CC-BY-4.0
metadata:
  category: people
  subshelf: interviews
  tags: asb, interview, hypotheses, people
  added: "2026-12-04"
  featured: false
  source: import
  author: Jason Cohen
  authorUrl: "https://github.com/asmartbear"
  authorKind: person
  curator: Brandon
  upstream: asmartbear/asb-skills
  upstreamCommit: fe5c300fb92a36e541ff059ff89e9fe2085c1a88
  upstreamPath: .claude/skills/asb-interview-hypotheses/SKILL.md
  upstreamLicense: CC-BY-4.0
  copyright: Copyright Jason Cohen
---

# Asb interview hypotheses

Do this one job: a hypothesis list for customer interviews. Adapted from `asmartbear/asb-skills` at commit `fe5c300fb92a` (CC-BY-4.0). Copyright Jason Cohen

## Steps

1. Confirm the numbered goals the user already wrote. If there are no goals, ask. Do not invent a learning goal.
2. For each goal, write the user's current best guess as a numbered hypothesis. Use their words. A goal with no guess stays labeled unknown.
3. Make each hypothesis falsifiable: name the observation that would support it and the observation that would contradict it. If the user cannot name either, mark that hypothesis incomplete and stop on it.
4. Map each hypothesis to the goal it answers. Do not write interview questions in this skill, and do not decide whether a hypothesis is true.
5. Validate the draft against that list: every hypothesis is the user's guess, each one names how it could fail, and no question list is attached.

## Example

User: Goal G1 is why teams export. Guess: they export to leave. A note that would contradict it: they export to share the file inside the company.

Agent: H1 maps to G1. The guess is that they export to leave. An internal share would contradict it. No interview question is written, and the guess is not marked true.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not interview anyone and does not score a person.
