---
name: citation-management
description: >-
  Turns DOIs, PubMed ids, arXiv ids, or a pasted citation into a BibTeX entry
  and flags gaps. Use when the user asks for a bibliography, a BibTeX check, or
  a duplicate pass on references they already have.
license: MIT
metadata:
  category: education
  subshelf: lessons
  tags: citation, bibtex, education
  added: "2026-12-07"
  featured: false
  source: import
  author: K-Dense Inc.
  authorUrl: "https://github.com/K-Dense-AI"
  authorKind: organization
  curator: Brandon
  upstream: K-Dense-AI/scientific-agent-skills
  upstreamCommit: 06ce43d059369d7e1d7c3dad9f9df57c120f9368
  upstreamPath: skills/citation-management/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 K-Dense Inc.
---

# Citation management

Do this one job: a bibliography from citations the user supplied. Adapted from `K-Dense-AI/scientific-agent-skills` at commit `06ce43d05936` (MIT). Copyright (c) 2025 K-Dense Inc.

## Steps

1. Confirm each identifier or pasted citation, and the BibTeX style if the user named one. Ask for a missing title or year instead of inventing it.
2. Write one BibTeX entry per item. Use only authors, title, year, venue, and id that the user supplied. Mark every other field unknown.
3. Choose the entry type from what the paste supports: article when a journal is named, misc when it is not. Do not guess a page range.
4. Flag a duplicate when two entries share a DOI, a PubMed id, or an arXiv id. Do not merge them unless the user asked.
5. Do not call a search script, and do not read an API key. This skill has no bundled search tool.
6. Validate the file: every entry traces to a supplied citation, and unknown fields stay unknown.

## Example

User: DOI 10.5555/1234567. Title "Queue notes". Authors Ada Lovelace. Year 2024. Journal "Sample Notes". Check it against the arXiv id 2401.00001 I also pasted, which has the same title.

Agent: Two BibTeX entries. The DOI entry is an article with the journal filled in. The arXiv entry is misc, with pages unknown. The note flags the shared title and does not merge the rows.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent citations, metrics, or files the user did not provide.
