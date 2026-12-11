---
name: literature-search-openalex
description: >-
  Writes an OpenAlex reading list from work rows the user already pasted. Use
  when the user asks for scholarly works, a DOI they have, or a citation count
  already in the paste, and does not want a download script.
license: Apache-2.0
metadata:
  category: education
  subshelf: lessons
  tags: literature, search, openalex, education
  added: "2026-12-10"
  featured: false
  source: import
  author: Google DeepMind
  authorUrl: "https://github.com/google-deepmind"
  authorKind: organization
  curator: Brandon
  upstream: google-deepmind/science-skills
  upstreamCommit: 370f8f33e5bb27dffe8289ea9bdec436686613ce
  upstreamPath: skills/literature_search_openalex/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Google DeepMind
---

# Literature search on OpenAlex

Do this one job: a reading list from OpenAlex work rows the user already pasted. Adapted from `google-deepmind/science-skills` at commit `370f8f33e5bb` (Apache-2.0). Copyright Google DeepMind

## Steps

1. Confirm the research question and whether the user pasted work rows, a DOI, or an author name with no rows. Ask for a missing question. Do not invent titles or identifiers.
2. If the user pasted only a DOI, list that DOI and mark title, year, and cited-by count unknown.
3. If the user pasted rows, copy only the title, year, DOI, authorship as written, source name, and cited-by count that appear in the paste. Leave every other field unknown.
4. If the user named an author or institution and pasted no rows, stop after restating the name. Say the reading list is unknown. Do not resolve the name to an identifier and do not call an API.
5. A cited-by count is only the number in the paste. Do not compute an h-index. When a row has no license, say the work's license is unchecked. Do not claim a PDF was read.
6. Validate the list against the paste: every DOI traces to the user, and gaps stay labeled unknown.

## Example

User: Question is citation context for one work. Row: title "Example graph paper", year 2019, DOI 10.5678/example.2019, cited-by 40. No institution.

Agent: The reading list has that one row. Institution and every other work are unknown. Cited-by stays 40. No PDF is downloaded.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. Do not ask for a credential. This skill does not invent works, citation counts, or files the user did not provide.
