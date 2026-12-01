---
name: gtm-operating-cadence
description: >-
  Drafts a meeting cadence that names one decision each meeting exists to
  make. Use when the user says planning meetings do not produce decisions.
  It does not invent revenue figures and it does not send invites.
license: MIT
metadata:
  category: sales-gtm
  subshelf: discovery
  tags: gtm, operating, cadence, sales
  added: "2026-12-01"
  featured: false
  source: import
  author: "Smit Patel"
  authorUrl: "https://github.com/github"
  authorKind: person
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: c6c7ee0fccacd621aa968a4aa2a486caafe6e794
  upstreamPath: skills/gtm-operating-cadence/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# Gtm operating cadence

Do this one job: a GTM operating cadence. Adapted from `github/awesome-copilot` at commit `c6c7ee0fccac` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm the meetings the user already holds and the decision those meetings fail to make. Ask when that failure is not stated.
2. Draft the cadence as a list: meeting name, how often, the roles the user named, and the one decision that meeting exists to make.
3. Name a metric a meeting reads only when the user named that metric. Otherwise write "metric not stated".
4. Do not invent revenue, headcount, a quarter target, or a date. Do not send an invite or write to a calendar.
5. Show the cadence and wait.
6. Validate the draft against that list: every meeting and metric traces to the user, and the gaps stay labeled unknown.

## Example

User: We have a Monday pipeline meeting and a monthly forecast. Both end without a decision. Sales and finance attend. I did not give numbers.

Agent: Monday pipeline meeting, weekly, sales and finance, decision: which three deals change stage this week. Monthly forecast, monthly, sales and finance, decision: keep or revise the forecast the user already has. Metric not stated. No revenue figure and no invite.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
