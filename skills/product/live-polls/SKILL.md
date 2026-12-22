---
name: live-polls
description: >-
  Writes poll questions for a meeting the user described, with the decision
  each poll will inform and a note of the spread. Use when the user asks for a
  live poll, a confidence vote, or dot-voting in a workshop. It does not open a
  vendor room and it does not invent votes.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: live, polls, product
  added: "2026-12-18"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-execution/skills/live-polls/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Live polls

Write the polls a session needs, and say what each result will decide. Collect votes before discussion. A room is not a sample of customers.

Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn.

## Steps

1. Confirm the decisions the session must make. If no decision is named, ask. Do not add a poll that would not change the next step.
2. Write one poll per decision, in the order the user listed. Keep each question to one idea. Options cover the answers they named. Do not add a leading word.
3. State, before the vote, what the result will decide, using only a rule they supplied. If they named no rule, the decision rule stays unknown.
4. If they later paste vote counts, record the counts, the spread, and the decision those counts informed. Do not invent a vote, a participant, or a percentage.
5. Validate that every poll maps to a named decision, that results stay hidden in the plan until the vote closes, and that a missing count stays blank.

## Example

User: The workshop must choose which onboarding flow to test first. Options: checklist, or empty state. No vote has been taken. No decision rule.

Agent: One poll: which onboarding flow to test first, with those two options. The decision rule is unknown. No counts are filled in. The plan says to collect votes before discussion.

## Boundaries

Do not launch a poll, install a tool, or treat twelve workshop votes as a customer survey. Show the draft and wait.
