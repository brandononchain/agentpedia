---
name: literature-search-europepmc
description: >-
  Writes a Europe PMC reading list from metadata the user already pasted. Use
  when the user asks for life-science papers, a PMID, a PMCID, or a DOI they
  have, and does not want a download script.
license: Apache-2.0
metadata:
  category: education
  subshelf: lessons
  tags: literature, search, europepmc, education
  added: "2026-12-10"
  featured: false
  source: import
  author: Google DeepMind
  authorUrl: "https://github.com/google-deepmind"
  authorKind: organization
  curator: Brandon
  upstream: google-deepmind/science-skills
  upstreamCommit: 370f8f33e5bb27dffe8289ea9bdec436686613ce
  upstreamPath: skills/literature_search_europepmc/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Google DeepMind
---

# Literature search on Europe PMC

Do this one job: a reading list from Europe PMC fields the user already pasted. Adapted from `google-deepmind/science-skills` at commit `370f8f33e5bb` (Apache-2.0). Copyright Google DeepMind

## Steps

1. Confirm the research question, any date window, and whether the user pasted rows or an identifier (DOI, PMID, or PMCID). Ask for a missing question. Do not invent titles.
2. If the user pasted only an identifier, list that identifier and mark title, authors, and date unknown.
3. If the user pasted rows, copy only the title, authors, publication date, DOI, PMID, PMCID, and open-access flag that appear in the paste. Leave every other field unknown.
4. If the user did not paste rows, stop after restating the question. Say the reading list is unknown. Do not call an API and do not run a search script.
5. A paper is not a treatment note. When a row has no license, say the paper's license is unchecked. Do not claim a PDF or full text was read.
6. Validate the list against the paste: every identifier traces to the user, and gaps stay labeled unknown.

## Example

User: Question is CRISPR delivery reviews from 2023. I have one row: title "Example delivery review", DOI 10.1234/example.2023, PMID 12345678, open access yes. No authors in the paste.

Agent: The reading list has that one row. Authors and every other paper are unknown. No PDF is downloaded and no API script is run.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent papers or fetch a date range. It does not turn a paper into medical advice.
