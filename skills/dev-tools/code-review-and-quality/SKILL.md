---
name: code-review-and-quality
description: >-
  Reviews a diff for correctness, edge cases, tests, and maintainability, and
  writes findings ordered by severity. Use when the user asks for a code review,
  a pull-request review, or a quality check before merge.
license: MIT
metadata:
  category: dev-tools
  subshelf: review
  tags: code, review, quality, dev
  added: "2026-12-23"
  featured: false
  source: import
  author: Addy Osmani
  authorUrl: "https://github.com/addyosmani"
  authorKind: person
  curator: Brandon
  upstream: addyosmani/agent-skills
  upstreamCommit: 702dac3bb2282d8c88c003acb15070e21331cd08
  upstreamPath: skills/code-review-and-quality/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Addy Osmani
---

# Code review and quality

Do this one job: a code review of the diff the user supplied. Adapted from `addyosmani/agent-skills` at commit `702dac3bb228` (MIT). Copyright (c) 2025 Addy Osmani.

## Steps

1. Confirm the diff, the stated intent, and any spec the user pointed at. If the diff is missing, ask. Do not invent a file path or a test result.
2. Check whether the change matches the stated intent. Note a mismatch before style comments.
3. Look for defects that can ship a bug: missed edge cases, error paths, off-by-one errors, races, and state that can get out of sync. Cite the file and the line or hunk.
4. Check whether tests cover the change. If tests were not supplied, say coverage is unknown. Do not claim a suite passed.
5. Note maintainability issues only when they hide a defect or make the next change unsafe. Leave taste nits out unless the user asked for them.
6. Order findings by severity. Show the review and wait. Do not push, merge, or edit the code in this pass.
7. Validate that every finding cites the supplied diff, and that no finding claims a test run that was not shown.

## Example

User: Intent: reject an empty title. Diff: `if title is None: return error` in `save.py`. No tests pasted.

Agent: Finding: empty string still saves, because only `None` is rejected. Tests: unknown, none were pasted. No merge is performed.

## Boundaries

Do not publish the review, merge the change, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent files, test results, or line numbers the user did not provide.
