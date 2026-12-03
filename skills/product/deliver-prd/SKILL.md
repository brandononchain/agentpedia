---
name: deliver-prd
description: >-
  Writes an engineering handoff from a problem and a scope the user already
  agreed. Use when the user wants testable requirements, an explicit in-scope
  and out-of-scope list, and one check per requirement. It does not open
  tickets and it does not replace a one-page pitch.
license: Apache-2.0
metadata:
  category: product
  subshelf: specs
  tags: deliver, prd, product
  added: "2026-12-03"
  featured: false
  source: import
  author: product-on-purpose
  authorUrl: "https://github.com/product-on-purpose"
  authorKind: organization
  curator: Brandon
  upstream: product-on-purpose/pm-skills
  upstreamCommit: ff3ee7041b8abc0dcce7a2bb2dfc567a633748e5
  upstreamPath: skills/deliver-prd/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright 2026 Jonathan Prisant
---

# Deliver PRD

Do this one job: an engineering handoff PRD. Adapted from `product-on-purpose/pm-skills` at commit `ff3ee7041b8a` (Apache-2.0). Copyright 2026 Jonathan Prisant

## Steps

1. Confirm the problem, the agreed approach, and who will build it. If the problem is still contested, stop and say a PRD is early.
2. Restate the problem in the user's words, then the outcome they named. Leave any baseline or target blank when they did not supply the number.
3. List functional requirements that a person can check. Each one says what the system must do, not how the code is structured.
4. When a model produces the feature's output, add a row for each behavior that must hold, including what the feature does when it should not answer. A deterministic check stays an ordinary requirement.
5. State what is in scope, out of scope, and deferred. Name a dependency or a risk only when the user named it, and mark the rest unknown.
6. Validate the draft against that list: every requirement traces to the user, each one has a check, and the gaps stay labeled unknown.

## Example

User: The billing page fails when a card is declined. We agreed to show the processor message and a retry button. Do not design the charge API. Success is "the user can tell why it failed." No baseline number.

Agent: The PRD states that problem and that outcome. Requirements are the message and the retry button, each with a check. The charge API is out of scope. The success measure has no number because the user did not give one.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
