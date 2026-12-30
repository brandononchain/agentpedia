---
name: finishing-a-development-branch
description: >-
  Presents merge, pull-request, or keep-as-is options after a development branch
  is ready to integrate. Use when implementation is complete and the user needs
  to choose how the branch should land.
license: MIT
metadata:
  category: dev-tools
  subshelf: git
  tags: git, branch, integrate
  added: "2026-12-29"
  featured: false
  source: import
  author: Jesse Vincent
  authorUrl: "https://github.com/obra"
  authorKind: person
  curator: Brandon
  upstream: obra/superpowers
  upstreamCommit: 522986dabe61efd8bee711a6ffe30df679cf6195
  upstreamPath: skills/finishing-a-development-branch/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Jesse Vincent
---

# Finishing a development branch

Do this one job: show the integration choices for a finished branch and wait for the user to pick one. Adapted from `obra/superpowers` at commit `522986dabe61` (MIT). Copyright (c) 2025 Jesse Vincent.

## Steps

1. Confirm the branch name, the test command the project already uses, and the base branch if the user named it. If the base is unknown, ask. Do not assume `main`.
2. Run the project's test suite on the tree that would be integrated. If tests fail, report the failures and stop. Do not present the menu on a red suite.
3. Detect whether this checkout is a normal repository, a named-branch worktree, or a detached HEAD. List any uncommitted or untracked files. Those files stay in place until the user decides what happens to them.
4. Present the menu and wait. On a named branch: merge locally, push and open a pull request, or keep the branch as-is. On a detached HEAD: push as a new branch and open a pull request, or keep as-is. Do not add a discard option unless the user already asked to throw the work away.
5. Carry out only the option the user picks. A local merge stays local until tests on the merged result pass. A pull request keeps the worktree. Keep-as-is changes nothing.
6. Validate the outcome: tests were run on the integrated tree or the branch was left unchanged, no uncommitted file was deleted, and no force-push ran.

## Example

User: The retry-queue branch is done. Tests are `npm test`. Base is `main`.

Agent: `npm test` passes on `retry-queue`. The checkout is a named-branch worktree with no uncommitted files. The menu is: merge back to `main` locally, push and create a pull request, or keep the branch as-is. Nothing is merged or pushed until the user picks one.

## Boundaries

Do not publish the result, send it, or delete anything. Show the menu and wait. Do not install packages or phone a vendor. This skill does not invent a base branch, a test result, or a pull-request URL. It does not delete uncommitted files. It does not force-remove a worktree. It does not force-push.
