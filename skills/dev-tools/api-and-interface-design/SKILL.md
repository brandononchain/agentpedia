---
name: api-and-interface-design
description: >-
  Drafts a stable API or module contract: resources, errors, validation at the
  boundary, and additive changes. Use when the user asks to design an API, a
  type contract, or a public interface between modules.
license: MIT
metadata:
  category: dev-tools
  subshelf: guides
  tags: api, interface, design, dev-tools
  added: "2026-12-22"
  featured: false
  source: import
  author: Addy Osmani
  authorUrl: "https://github.com/addyosmani"
  authorKind: person
  curator: Brandon
  upstream: addyosmani/agent-skills
  upstreamCommit: 6d9652ef3c1d10676d2bd61284e66c86cd3c6b41
  upstreamPath: skills/api-and-interface-design/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Addy Osmani
---

# Api and interface design

Do this one job: a contract for an API or module boundary the user named. Adapted from `addyosmani/agent-skills` at commit `6d9652ef3c1d` (MIT). Copyright (c) 2025 Addy Osmani.

## Steps

1. Confirm the consumers, the resources, and the operations the user named. If the resource list is missing, ask. Do not invent an endpoint, a field, or a status code the user did not need.
2. Write the contract before any implementation note: inputs, outputs, and one error shape used everywhere.
3. Put validation at the boundary where untrusted input enters. Do not require the same check between internal helpers that already share the contract.
4. Prefer additive optional fields over renaming or removing a field. Call out any breaking change the user asked for.
5. For a list operation, include pagination unless the user said the list is bounded and small. For a state-changing retry, say whether an idempotency key is honored.
6. Show the contract and wait. Do not generate a server or publish docs in this skill.
7. Validate that every field traces to the user's request, and that errors share one shape.

## Example

User: Design a contract for listing tasks and creating a task. Consumers are a web app. Fields I care about: title, done, createdAt. No auth design yet.

Agent: GET list with pagination, POST create with title required, one error object, and auth marked unknown. No extra resources.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
