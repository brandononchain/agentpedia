---
name: sentiment-analysis
description: >-
  Groups pasted feedback into themes and counts how often each theme appears.
  Use when the user wants a read of reviews, survey rows, or tickets they
  already pasted. It does not invent a score or an NPS.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: sentiment, feedback, product
  added: "2026-12-16"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-market-research/skills/sentiment-analysis/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Sentiment analysis

Do this one job: themes from feedback the user pasted. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the pasted rows and what one row is. If there is no paste, ask. Do not open a survey tool or add a quote.
2. Group rows that say the same thing. Name the theme in the user's words. Count the rows in the paste that belong to it.
3. Under each theme, quote one row from the paste. Mark a theme praise or complaint only when the row's wording supports that.
4. Do not assign a score from -1 to 1, an NPS, or a segment the paste does not describe. A small theme stays small. Say the row count.
5. Validate that every count matches the paste and every quote appears in it.

## Example

User: Three rows. "Export is slow." "Export timed out." "Love the editor."

Agent: Complaint, export speed, 2 rows, quote "Export is slow." Praise, editor, 1 row, quote "Love the editor." No score and no NPS.

## Boundaries

Do not publish the note, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
