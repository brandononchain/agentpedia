---
name: ci-cd-and-automation
description: >-
  Lists the quality gates for a pipeline the user describes. Use when the user
  asks which checks should block a merge. It does not enable a deploy and it
  does not edit a workflow on a remote.
license: MIT
metadata:
  category: devops-cloud
  subshelf: ci
  tags: ci, cd, automation, devops
  added: "2026-12-04"
  featured: false
  source: import
  author: Addy Osmani
  authorUrl: "https://github.com/addyosmani"
  authorKind: person
  curator: Brandon
  upstream: addyosmani/agent-skills
  upstreamCommit: 57d90c8b288b6d87787e6451f24af6e095ef4488
  upstreamPath: skills/ci-cd-and-automation/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Addy Osmani
---

# CI and automation

Do this one job: a quality-gate note. Adapted from `addyosmani/agent-skills` at commit `57d90c8b288b` (MIT). Copyright (c) 2025 Addy Osmani

## Steps

1. Confirm the checks the user says the repo already runs, and the branch they run on. Do not invent a CI provider.
2. List the gates in the order the user named: lint, type check, tests, and build, and only the ones they said exist. A check they did not name stays off the list.
3. Say what blocks merge, using the review rule the user stated. If they stated none, leave the review rule unknown.
4. Do not enable a deploy, open a cloud console, or change a workflow on a remote. The result is a note.
5. Validate the draft against that list: every gate is one the user named, and no deploy step was added.

## Example

User: The repo runs eslint and unit tests on pull requests. One review is required. There is no type check and no deploy step.

Agent: Gates are eslint, then unit tests. Type check is omitted because the user did not name it. Merge waits on one review. No deploy is added.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not deploy, roll back, or edit a remote workflow.
