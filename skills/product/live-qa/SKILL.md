---
name: live-qa
description: >-
  Plans a live audience Q&A and turns the questions the user pastes into a FAQ
  with an owner for each open item. Use when the user asks to run or close out
  Q&A for an all-hands, AMA, webinar, launch, or talk.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: live, qa, product
  added: "2026-12-21"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-execution/skills/live-qa/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Live Q&A

Do this one job: a live Q&A plan and FAQ from questions the user already has. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn.

## Steps

1. Confirm the session type, the audience, and the questions or notes the user pasted. If the questions are missing, ask. Do not invent a question or a vote count.
2. Draft the run plan: when questions open, who moderates, and that names stay optional. Keep the tool the team already named. Do not require a vendor, an install, or a new account.
3. Order the pasted questions by the votes the user supplied. If a top question will be skipped, say so and give the reason the user stated.
4. Quote each question as written. Draft an answer only from facts the user supplied. If the answer is unknown, say so and leave an owner blank until the user names one.
5. After the session, draft a FAQ: answered questions first, then open questions grouped by theme. Give each open theme an owner and a date only when the user supplied them.
6. Do not publish, send, or post the FAQ. Show the draft and wait.
7. Validate that every question in the FAQ came from the paste, and that no answer adds a fact the user did not give.

## Example

User: All-hands questions: "Why did the mobile date move?" with 12 votes, and "Will support hours change?" with 4 votes. The date moved because the vendor slipped. Support hours are undecided.

Agent: FAQ lists the mobile-date question first, with the vendor slip as the answer. Support hours stay open, owner unknown. No extra question is added. Nothing is posted.

## Boundaries

Do not plant questions, publish answers, or open a live room. Do not invent votes, names, or product facts. Show the draft and wait. Do not install packages or phone a vendor.
