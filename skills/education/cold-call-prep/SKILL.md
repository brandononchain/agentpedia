---
name: cold-call-prep
description: >-
  Predicts likely cold-call questions from a case text the student pasted and
  drills those questions without giving the holding first. Use when the user
  asks to prep for class, a cold call, or what a professor might ask on an
  assigned reading.
license: Apache-2.0
metadata:
  category: education
  subshelf: practice
  tags: cold, call, prep, education
  added: "2026-12-21"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/claude-for-legal
  upstreamCommit: 4a6c651889c97cc9140580363c73e0eb17379c2b
  upstreamPath: law-student/skills/cold-call-prep/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Cold-call prep

Do this one job: a cold-call drill from a reading the student already has. Adapted from `anthropics/claude-for-legal` at commit `4a6c651889c9` (Apache-2.0). Copyright Anthropic.

## Steps

1. Confirm the case text or casebook excerpt, the class, and any professor notes the student supplied. If only a case name was given, ask for the text. Do not invent facts of a case that was not pasted.
2. If the question is about a real dispute, a real person, or a real deadline, stop. Say this is study of a hypothetical or assigned reading, not legal advice, and that a real matter needs a lawyer.
3. Write six to ten questions from the pasted text only, across facts, holding, reasoning, a changed-fact hypo, and policy. Rank facts and holding first.
4. Ask one question. Wait. If the answer is thin, ask a narrower question from the same text. Do not state the holding until the student has tried.
5. If the student is stuck after a narrower question, point at the paragraph to re-read. Do not finish the answer for them.
6. After the drill, list what was strong, shaky, or missed, and the lines in the paste to re-read before class.
7. Validate that every question can be answered from the pasted reading, and that no unstated fact was added.

## Example

User: Here is the assigned case excerpt. The court says the buyer accepted by keeping the goods. Prep a cold call. Do not give the holding first.

Agent: Asks who the parties are and what the buyer did, then waits. After the student answers, asks what rule follows from keeping the goods. The summary says the holding was shaky and names the paragraph to re-read. No fact outside the excerpt is added.

## Boundaries

This is class prep, not legal advice. Do not invent a holding, a citation, or a professor preference the user did not state. Show the drill and wait. Do not install packages or phone a vendor.
