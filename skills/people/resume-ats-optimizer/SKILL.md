---
name: resume-ats-optimizer
description: >-
  Checks a resume the user pasted against a job description for parser-hostile
  formatting and missing keywords, without adding experience. Use when the user
  asks whether a resume will parse, which job-description terms are absent, or
  how to make headings ATS-plain.
license: MIT
metadata:
  category: people
  subshelf: roles
  tags: resume, ats, optimizer, people
  added: "2026-12-24"
  featured: false
  source: import
  author: Resume Skills
  authorUrl: "https://github.com/Paramchoudhary"
  authorKind: person
  curator: Brandon
  upstream: Paramchoudhary/ResumeSkills
  upstreamCommit: 74ae19e7c62b0516d1c298328e5544976c12da5d
  upstreamPath: skills/resume-ats-optimizer/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Resume Skills
---

# Resume ATS optimizer

Do this one job: an ATS check of a resume and job description the user supplied. Adapted from `Paramchoudhary/ResumeSkills` at commit `74ae19e7c62b` (MIT). Copyright (c) 2026 Resume Skills.

## Steps

1. Confirm the resume text and the job description the user pasted. If either is missing, ask. Do not look up the employer, invent a keyword, or add a job the resume does not already state.
2. Flag formatting that commonly breaks parsers when it is visible in the paste: tables, multi-column layout, text in headers or footers, or contact details only in an image. If the paste is plain text, say layout could not be checked.
3. List job-description terms that already appear in the resume, and terms that do not. Quote both sides. Do not invent a match score unless the user asked for a simple count of matched terms over terms listed.
4. Suggest keyword placements only where the resume already supports the claim. If the resume does not show the skill, say the term is unsupported and leave it out.
5. Suggest plain headings and a single-column order only as edits to the supplied resume. Do not rewrite the person's history.
6. Validate that every suggested keyword appears in the job description, that no new employer or metric was added, and that unsupported terms stay marked unsupported.

## Example

User: Resume lists "Python" and "SQL" and uses a two-column layout. Job description asks for Python, SQL, and dbt. No dbt on the resume.

Agent: Python and SQL match. dbt is absent and unsupported, so it is not added. The two-column layout is flagged as parser-hostile. No match percentage is invented beyond the three listed terms.

## Boundaries

Do not submit an application, email a recruiter, or invent experience. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent employers, metrics, or files the user did not provide.
