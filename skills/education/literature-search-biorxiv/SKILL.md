---
name: literature-search-biorxiv
description: >-
  Writes a bioRxiv or medRxiv reading list from metadata the user already
  pasted. Use when the user asks for life-science preprints, a DOI they have,
  or a date-bounded note and does not want a download script.
license: Apache-2.0
metadata:
  category: education
  subshelf: lessons
  tags: literature, search, biorxiv, education
  added: "2026-12-09"
  featured: false
  source: import
  author: Google DeepMind
  authorUrl: "https://github.com/google-deepmind"
  authorKind: organization
  curator: Brandon
  upstream: google-deepmind/science-skills
  upstreamCommit: 370f8f33e5bb27dffe8289ea9bdec436686613ce
  upstreamPath: skills/literature_search_biorxiv/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Google DeepMind
---

# Literature search on bioRxiv

Do this one job: a reading list from bioRxiv or medRxiv metadata the user already pasted. Adapted from `google-deepmind/science-skills` at commit `370f8f33e5bb` (Apache-2.0). Copyright Google DeepMind

## Steps

1. Confirm the research question, any date window or category, and whether the user pasted rows or a DOI. Ask for a missing question. Do not invent titles.
2. If the user pasted a DOI and no other fields, list that DOI and mark title, authors, and date unknown.
3. If the user pasted rows, copy only the title, authors, posted date, DOI, and server (bioRxiv or medRxiv) that appear in the paste. Leave every other field unknown.
4. If the user did not paste rows, stop after restating the question and the date window. Say the reading list is unknown. Do not call an API and do not run a search script.
5. A preprint is not a finished paper and not a treatment note. When a row includes no license, say the paper's license is unchecked. Do not claim a PDF was read.
6. Validate the list against the paste: every DOI traces to the user, and gaps stay labeled unknown.

## Example

User: Question is protein-folding preprints posted in January 2024. I have one row: bioRxiv, DOI 10.1101/2024.01.05.123456, title "Example fold", authors Lee, posted 2024-01-05. No category in the paste.

Agent: The reading list has that one row. Category and every other paper are unknown. No PDF is downloaded and no API script is run.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent papers or fetch a date range. It does not turn a preprint into medical advice.
