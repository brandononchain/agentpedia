---
name: executing-plans
description: >-
  Carries out the next task on a written implementation plan and records the
  check that was run. Use when the user wants that plan executed in this
  session. It stops before a commit, a push, or a delete.
license: MIT
metadata:
  category: dev-tools
  subshelf: guides
  tags: executing, plans, dev
  added: "2026-12-09"
  featured: false
  source: import
  author: Jesse Vincent
  authorUrl: "https://github.com/obra"
  authorKind: person
  curator: Brandon
  upstream: obra/superpowers
  upstreamCommit: 22f0b463e7a5e579904dd6211a520321035526f7
  upstreamPath: skills/executing-plans/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Jesse Vincent
---

# Executing plans

Do this one job: the next task on a plan the user already wrote. Adapted from `obra/superpowers` at commit `22f0b463e7a5` (MIT). Copyright (c) 2025 Jesse Vincent

## Steps

1. Confirm the plan text and which task is next. If the plan does not name a check for that task, ask. Do not invent the rest of the plan.
2. Restate the task in one sentence and the check that would show it is done. Stop if the task is a commit, a push, a publish, a force-delete, or anything else irreversible, and ask first.
3. Do the task from the repo. When the plan says to prove a failure before a fix, run that check, then the fix, then the check again. Record what the check printed.
4. Write a ledger line: done, blocked, or ruling. A ruling is a conflict between the plan and the repo, what was decided, and what is wrong if that decision is wrong. Do not mark done when the check was not run.
5. Show the ledger and wait before the following task. Do not commit unless the user asks for that commit after seeing the ledger.
6. Validate the ledger against the plan: the task id matches, and the check output is quoted rather than summarized away.

## Example

User: Plan task 2 is "reject an empty name in the parser" and the check is the unit test `test_empty_name`. Do not commit.

Agent: Runs that test, applies the smallest parser change that makes it pass, runs it again, and ledgers `task 2 done` with the passing test name. No commit is made.

## Boundaries

Do not push, publish, or delete. Show the ledger and wait. Do not install packages or phone a vendor. This skill does not skip the plan's check and does not widen the task to a neighboring rewrite.
