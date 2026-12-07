---
name: literature-search-arxiv
description: >-
  Writes an arXiv query and a reading list from results the user already
  pasted. Use when the user asks for papers, preprints, or specific arXiv ids
  and does not want a download script.
license: Apache-2.0
metadata:
  category: education
  subshelf: lessons
  tags: literature, search, arxiv, education
  added: "2026-12-07"
  featured: false
  source: import
  author: Google DeepMind
  authorUrl: "https://github.com/google-deepmind"
  authorKind: organization
  curator: Brandon
  upstream: google-deepmind/science-skills
  upstreamCommit: 370f8f33e5bb27dffe8289ea9bdec436686613ce
  upstreamPath: skills/literature_search_arxiv/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Google DeepMind
---

# Literature search on arXiv

Do this one job: an arXiv search note. Adapted from `google-deepmind/science-skills` at commit `370f8f33e5bb` (Apache-2.0). Copyright Google DeepMind

## Steps

1. Confirm the research question, any author or date limit, and whether the user already pasted results. Ask for a missing question. Do not invent paper titles.
2. Write one arXiv query from those words. Name the fields used, such as title, author, or abstract. Do not run a search script this skill does not include.
3. If the user pasted results, list only the title, authors, date, and arXiv id that appear in that paste. Leave any other field unknown.
4. If the user did not paste results, stop after the query and say the reading list is unknown.
5. When a row includes a full-text note, say the paper's own license is unchecked. Do not claim a PDF was read.
6. Validate the list against the paste: every id traces to the user, and gaps stay labeled unknown.

## Example

User: Question is "attention mechanisms in machine translation" after 2017. I already have one hit: 1706.03762, Vaswani and others, Attention Is All You Need, 2017.

Agent: Query `ti:attention AND abs:"machine translation"` with a submitted-date sort after 2017. The reading list has one row, 1706.03762, and says every other result is unknown. No PDF is downloaded.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent papers, metrics, or files the user did not provide.
