---
name: agentic-eval
description: >-
  Writes a self-check loop for an agent: the rubric, when to stop, and what to
  change when a check fails. Use when the user wants an evaluator or a
  reflection pass on agent output and supplies the rubric or a failing example.
license: MIT
metadata:
  category: agent-ops
  subshelf: evaluation
  tags: agentic, eval, agent
  added: "2026-12-15"
  featured: false
  source: import
  author: "GitHub, Inc."
  authorUrl: "https://github.com/github"
  authorKind: organization
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: ecb02268b515947916b88e818aa253de7cab48e0
  upstreamPath: skills/agentic-eval/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# Agentic eval

Do this one job: a self-check loop. Adapted from `github/awesome-copilot` at commit `ecb02268b515` (MIT). Copyright GitHub, Inc.

## Steps

1. Name the agent job and the rubric the user supplied. A rubric item needs an observable result, such as a phrase that must appear or a number that must match. If the user did not give one, ask. "Be helpful" is not a rubric item.
2. Write the loop: produce a draft, score it against each rubric item as pass or fail with a quote from the draft, then revise only the failing items.
3. Set the stop the user asked for. If they did not, stop after two revisions or when every item passes, whichever comes first.
4. When a check fails, name the item and the change. Do not add a rubric item during the loop.
5. Validate that every score quotes the draft or says the item was not shown. Do not report a pass for a run the user did not paste.

## Example

User: The agent writes a changelog. Rubric: each bullet names a file, and no bullet mentions a ticket the user did not list. Stop after one revision. Draft: "Fixed login."

Agent: Item "names a file": fail, the draft has no file. Item "no extra ticket": pass, no ticket is mentioned. One revision may add a file only if the user named it. The loop stops after that revision. This note does not claim the next draft passes.

## Boundaries

Do not declare a model the winner, invent a score for a run that was not pasted, or raise the rubric mid-loop. Show the loop and wait.
