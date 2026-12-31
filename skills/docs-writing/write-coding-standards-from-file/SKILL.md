---
name: write-coding-standards-from-file
description: >-
  Writes a coding standards note from the style the supplied files actually
  use. Use when the user asks for coding standards, a style guide, or house
  rules drawn from files they already have. It does not invent a rule the
  files do not show.
license: MIT
metadata:
  category: docs-writing
  subshelf: repository
  tags: standards, style, docs
  added: "2026-12-31"
  featured: false
  source: import
  author: "GitHub, Inc."
  authorUrl: "https://github.com/github"
  authorKind: organization
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: a76e5d427864407dd014a49602153da65083da3e
  upstreamPath: skills/write-coding-standards-from-file/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# Coding standards from files

Do this one job: write coding standards from the files the user supplied. Adapted from `github/awesome-copilot` at commit `a76e5d427864` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm which files or folders are in scope. If none were supplied, ask. Do not pull in a neighboring repo.
2. Read the supplied files for repeated choices: naming, file layout, error handling, tests, and comments. Record a rule only when the files show it more than once, or when the user named it.
3. Quote or cite the file that supports each rule. A one-off choice stays a note, not a standard.
4. List conflicts when two files disagree. Do not pick a winner unless the user named one.
5. Show the standards in the reply. Do not create a file or edit a README unless the user asked for that write.
6. Validate the note: every rule cites a supplied file, and no language or formatter was added from habit.

## Example

User: Use `src/pay.py` and `src/refund.py`. Both use `snake_case` functions and return a result object instead of raising on a declined card. `refund.py` logs with `print`; `pay.py` uses the project logger.

Agent: Standards: `snake_case` functions, and a result object for a declined card, both cited. Logging is a conflict: `print` versus the project logger. No README is edited.

## Boundaries

Do not invent a formatter, a linter, or a rule the files do not show. Do not write the standards into the repo unless asked. Show the note and wait.
