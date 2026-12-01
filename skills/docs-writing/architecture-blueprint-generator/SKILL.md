---
name: architecture-blueprint-generator
description: >-
  Writes an architecture blueprint from the files the user supplies. Use when
  the user asks how a codebase is put together. It does not describe a
  component that is not in those files.
license: MIT
metadata:
  category: docs-writing
  subshelf: repository
  tags: architecture, blueprint, generator, docs
  added: "2026-12-01"
  featured: false
  source: import
  author: "GitHub, Inc."
  authorUrl: "https://github.com/github"
  authorKind: organization
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: c6c7ee0fccacd621aa968a4aa2a486caafe6e794
  upstreamPath: skills/architecture-blueprint-generator/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# Architecture blueprint generator

Do this one job: an architecture blueprint. Adapted from `github/awesome-copilot` at commit `c6c7ee0fccac` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm which files or tree the user supplied. Ask before describing a part they did not include.
2. Name the stack and the pattern only when those files show them. Otherwise write "not in the files".
3. For each component the files show, state its job, what it is allowed to call, and what it does not own.
4. State the boundary the user named, or write "boundary not stated". Do not add a service, a database, or a queue that is not in the files.
5. Validate the draft against that list: every component name traces to a file the user supplied.

## Example

User: `api/server.ts` handles HTTP and calls `billing/charge.ts`. `charge.ts` only computes a total. There is no database in the tree I pasted.

Agent: Two components. `api/server.ts` accepts HTTP and may call `billing/charge.ts`. `billing/charge.ts` computes a total and does not own HTTP. Stack: not in the files, beyond the TypeScript the user showed. Database: not in the files. No queue is added.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
