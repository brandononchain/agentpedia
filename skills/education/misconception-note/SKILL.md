---
name: misconception-note
description: >-
  Names the gap between a learner answer the user pasted and the expected point
  in the user's own notes. Use when a teacher wants that mismatch written down.
  It does not grade and it does not add a fact from outside the notes.
license: Apache-2.0
metadata:
  category: education
  subshelf: assessment
  tags: misconception, assessment, education
  added: "2026-12-16"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Misconception note

Writes the mismatch between one learner answer and the point the teacher already wrote. It does not score the learner.

## Steps

1. Confirm the learner answer and the expected point from the user's notes. If either is missing, ask. Do not open a textbook or add a definition.
2. State the expected point in the user's words. State the answer in the learner's words.
3. Name the mismatch in one sentence: what the answer said that the expected point does not, or what the expected point says that the answer left out. If they match, say they match.
4. Write a correction that quotes the expected point. If the notes do not contain the correction, say the correction is unknown.
5. Validate that the expected point and the correction both appear in the user's notes, and that no grade was assigned.

## Example

User: Notes: "A skill is one job." Learner answer: "A skill is a folder of every task the agent might do."

Agent: Expected point quotes "A skill is one job." The answer says a folder of every task. Mismatch: the answer widens one job to every task. Correction quotes "A skill is one job." No grade.

## Boundaries

Do not publish the note, assign a score, or turn it into a credential. Show the mismatch and the correction, and wait.
