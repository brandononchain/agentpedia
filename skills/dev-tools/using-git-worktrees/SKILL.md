---
name: using-git-worktrees
description: >-
  Sets up an isolated git worktree for feature work after checking whether the
  checkout is already isolated. Use when the user asks to start work in a
  worktree or to keep the current branch untouched.
license: MIT
metadata:
  category: dev-tools
  subshelf: git
  tags: git, worktrees, isolation
  added: "2026-12-29"
  featured: false
  source: import
  author: Jesse Vincent
  authorUrl: "https://github.com/obra"
  authorKind: person
  curator: Brandon
  upstream: obra/superpowers
  upstreamCommit: 522986dabe61efd8bee711a6ffe30df679cf6195
  upstreamPath: skills/using-git-worktrees/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Jesse Vincent
---

# Using git worktrees

Do this one job: put the requested feature work in an isolated git worktree, or report that isolation already exists. Adapted from `obra/superpowers` at commit `522986dabe61` (MIT). Copyright (c) 2025 Jesse Vincent.

## Steps

1. Confirm the repository path, the branch name to create, and the base commit the user named. If the branch name or base is missing, ask. Do not invent a branch name.
2. Detect the current checkout. Compare the git dir with the common dir, and check whether this path is a submodule. If the git dir and common dir differ and this is not a submodule, report that the session is already isolated and stop. Do not create a second worktree.
3. If a declared worktree directory is already in the instructions, use it. Otherwise look for `.worktrees` and then `worktrees`. If neither exists, use `.worktrees` at the repository root. Prefer a native worktree tool when the host already provides one.
4. For a project-local directory, confirm it is ignored before creating the worktree. If it is not ignored, show the ignore line that would be needed and wait. Do not edit `.gitignore` or commit unless the user asks for that exact change.
5. Create the worktree on the named branch from the named base, then report the path, the branch, and the base commit. If creation fails because the sandbox blocked it, say so and leave the current checkout unchanged.
6. Validate the result: the new path is a linked worktree, `HEAD` matches the requested base, and the original checkout is still on its previous branch.

## Example

User: Start the retry-queue work in a worktree. Branch name `retry-queue`, base is the current `main` commit `a1b2c3d`.

Agent: The current checkout is a normal repository, not a linked worktree. `.worktrees` is already ignored. A worktree is created at `.worktrees/retry-queue` on branch `retry-queue` from `a1b2c3d`. The original checkout stays on `main`. No dependency install is run.

## Boundaries

Do not publish the result, send it, or delete anything. Show the report and wait. Do not install packages or phone a vendor. This skill does not invent a branch name, a base commit, or a worktree path the user did not accept. It does not commit, push, or remove a worktree.
