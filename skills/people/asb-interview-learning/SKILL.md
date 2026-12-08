---
name: asb-interview-learning
description: >-
  Proposes updates to a hypothesis list from interview notes the user pastes.
  Use when the user has debriefs and wants each hypothesis kept, revised, or
  marked disproved. It does not invent an interview and it does not run one.
license: CC-BY-4.0
metadata:
  category: people
  subshelf: interviews
  tags: asb, interview, learning, people
  added: "2026-12-04"
  featured: false
  source: import
  author: Jason Cohen
  authorUrl: "https://github.com/asmartbear"
  authorKind: person
  curator: Brandon
  upstream: asmartbear/asb-skills
  upstreamCommit: fe5c300fb92a36e541ff059ff89e9fe2085c1a88
  upstreamPath: .claude/skills/asb-interview-learning/SKILL.md
  upstreamLicense: CC-BY-4.0
  copyright: Copyright Jason Cohen
---

# Asb interview learning

Do this one job: a cited update to the hypothesis list. Adapted from `asmartbear/asb-skills` at commit `fe5c300fb92a` (CC-BY-4.0). Copyright Jason Cohen

## Steps

1. Confirm the hypothesis list and the interview notes the user supplied. If either is missing, ask. Do not add an interview that is not in the notes.
2. For each hypothesis, quote the note lines that support it, contradict it, or do not speak to it.
3. Propose one update: keep the hypothesis, revise it to a fact the notes stated, or mark it disproved. Cite the note for the proposal. A theme that appears once stays a single observation and is not promoted to a new hypothesis.
4. Do not change a goal the user did not ask to change, and do not schedule another interview.
5. Validate the draft against that list: every proposal cites a note the user supplied, and a hypothesis with no mention stays unchanged.

## Example

User: H1 says teams export to leave. Debrief 1 says they export and send the file to the other team. Debrief 2 does not mention export.

Agent: One proposal: revise H1. Debrief 1 contradicts "to leave" and says the file is sent internally. Debrief 2 does not speak to H1. H1 is not marked disproved from a single note.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent an interview, a person, or a count the notes did not contain.
