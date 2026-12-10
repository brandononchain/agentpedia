---
name: gtm-enterprise-account-planning
description: >-
  Writes an enterprise account plan and a mutual-action-plan health note from
  stakeholders, dates, and deal facts the user supplies. Use when the user
  asks whether a long sales cycle is still moving. It does not email the
  account.
license: MIT
metadata:
  category: sales-gtm
  subshelf: discovery
  tags: gtm, enterprise, account, sales
  added: "2026-12-09"
  featured: false
  source: import
  author: Smit Patel
  authorUrl: "https://github.com/github"
  authorKind: person
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: a79765242d31b158ce279f11a88f7eb155a52aea
  upstreamPath: skills/gtm-enterprise-account-planning/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright GitHub, Inc.
---

# Enterprise account planning

Do this one job: an account plan from deal facts the user already has. Adapted from `github/awesome-copilot` at commit `a79765242d31` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm the account, the close date the user hopes for, and the stakeholders they named, each with a role. Ask for a missing economic buyer instead of inventing one. Do not look up the company.
2. Restate the problem in the user's words and the mutual action plan as a list of tasks, owners, and dates they supplied. A task with no owner or no date is labeled incomplete.
3. Compare the last plan-update date to the date the user says is today. If the last update is more than 21 days earlier, label the plan stale. If either date is missing, the health note is unknown.
4. List MEDDICC fields only when the user filled them: metrics, economic buyer, decision criteria, decision process, identify pain, champion, competition. Leave a blank field unknown.
5. Do not draft an email to the account. Do not move a pipeline stage.
6. Validate the plan: every name, date, and dollar traces to the user.

## Example

User: Account Northwind. Today is 2026-12-09. The mutual action plan was last edited on 2026-11-01. Champion is Priya (director). Economic buyer was not named. No email.

Agent: The plan is stale because 2026-11-01 is more than 21 days before 2026-12-09. Priya is the champion. The economic buyer is unknown. No email is written.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent stakeholders, budgets, or a mutual investor. A stale label is a note about the dates supplied, not a forecast that the deal is dead.
