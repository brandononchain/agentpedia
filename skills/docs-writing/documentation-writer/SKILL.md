---
name: documentation-writer
description: >-
  Writes one Diataxis document, a tutorial, how-to, reference, or explanation,
  from facts the user supplied. Use when the user asks for software
  documentation and can name the reader, the goal, and the document type.
license: MIT
metadata:
  category: docs-writing
  subshelf: repository
  tags: documentation, writer, docs
  added: "2026-12-23"
  featured: false
  source: import
  author: "GitHub, Inc."
  authorUrl: "https://github.com/github"
  authorKind: organization
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: 72b50b3a8e3730d0d4f715cb8202740894414f74
  upstreamPath: skills/documentation-writer/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# Documentation writer

Do this one job: one Diataxis document from facts the user supplied. Adapted from `github/awesome-copilot` at commit `72b50b3a8e37` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm the document type (tutorial, how-to, reference, or explanation), the reader, the goal, and the facts or code the user supplied. If the type or the source facts are missing, ask. Do not invent an API, a flag, or a command.
2. Keep the draft inside that one type. A tutorial teaches one path. A how-to solves one problem. Reference lists the machinery. Explanation covers why.
3. Write only from the supplied facts. Mark a missing flag, default, or error as unknown. Do not complete a snippet from memory.
4. Use the reader's vocabulary from the request. Keep headings short. Put a command only when the user supplied it or the code shows it.
5. End with what the document does not cover, taken from the scope the user set.
6. Validate that every command and claim traces to the supplied material, and that the draft stays one document type.

## Example

User: How-to for experienced operators. Goal: rotate a log file. Facts: the service reads `LOG_PATH`; the user runs `logrotate` with the config they pasted. No other flags.

Agent: A how-to that uses `LOG_PATH` and the pasted `logrotate` config. No extra flag is added. The page says it does not cover log shipping.

## Boundaries

Do not publish the document, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent APIs, flags, or files the user did not provide.
