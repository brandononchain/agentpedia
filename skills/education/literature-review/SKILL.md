---
name: literature-review
description: >-
  Writes a literature review from papers and notes the user already listed.
  Use when the user asks to synthesize sources they have, compare findings, or
  draft a review section without a new database search.
license: MIT
metadata:
  category: education
  subshelf: lessons
  tags: literature, review, education
  added: "2026-12-23"
  featured: false
  source: import
  author: K-Dense Inc.
  authorUrl: "https://github.com/K-Dense-AI"
  authorKind: organization
  curator: Brandon
  upstream: K-Dense-AI/scientific-agent-skills
  upstreamCommit: e4e38c16181e688f379e7fbe287a9fae882b447d
  upstreamPath: skills/literature-review/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 K-Dense Inc.
---

# Literature review

Do this one job: a literature review from papers the user already listed. Adapted from `K-Dense-AI/scientific-agent-skills` at commit `e4e38c16181e` (MIT). Copyright (c) 2025 K-Dense Inc.

## Steps

1. Confirm the question, the inclusion rule if the user stated one, and each paper or note they supplied. If the question or the source list is missing, ask. Do not search a database or invent a citation.
2. Restate the question in the user's words. List each source with only the title, year, and identifier they gave. Mark a missing identifier unknown.
3. Group the sources by the themes the notes actually support. A theme with one source stays a single-source theme. Do not add a paper to fill a gap.
4. For each theme, write what the notes say the sources found, including disagreements. Keep association and causation in the user's words.
5. End with the gaps: unread papers, missing methods, and questions the list does not answer. Do not claim exhaustive coverage.
6. Validate that every cited finding traces to a supplied note, and that no new identifier was added.

## Example

User: Question: does spaced practice help adult vocabulary? Paper A, 2019, DOI 10.1000/example.a: adults recalled more words after spaced sessions. Paper B: unread. No other sources.

Agent: The review answers only from Paper A. Paper B stays unread. Coverage of the field is unknown. No extra DOI is added.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages, call a literature API, or download a PDF. This skill does not invent papers, findings, or files the user did not provide.
