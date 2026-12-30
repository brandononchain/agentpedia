---
name: user-research
description: >-
  Drafts a user-interview guide from the research question, audience, and
  session length the user supplies. Use when the user asks for interview
  questions, a discussion guide, or a research session plan before talking to
  users.
license: Apache-2.0
metadata:
  category: product
  subshelf: discovery
  tags: research, interview, discovery
  added: "2026-12-30"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: cda82fc853026cda5cfac488ea6d931cf5c89859
  upstreamPath: design/skills/user-research/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# User research

Do this one job: draft one interview guide from the research question the user supplied. Adapted from `anthropics/knowledge-work-plugins` at commit `cda82fc85302` (Apache-2.0). Copyright Anthropic.

## Steps

1. Confirm the research question, who will be interviewed, and the session length. If the question or the audience is missing, ask. Do not invent participants or a sample size.
2. Write a short opening that states the purpose and that the session is voluntary. Do not script a claim about the product that the user did not supply.
3. Order the questions: current workflow, the specific problem, then reaction only if a concept or prototype was named. Prefer open questions. Do not lead the participant toward a hoped-for answer.
4. Add probes under each main question. Keep the timed sections inside the session length the user stated.
5. List what the interviewer should capture: the participant's words, the task they described, and any quote worth keeping. Do not invent quotes.
6. Validate the guide: every question traces to the research question, the timing fits the stated length, and no finding is written as if the interview already happened.

## Example

User: 45-minute interviews with support leads. Question: how do they review a new agent skill today? No prototype yet.

Agent: The guide opens with the purpose, then asks how a skill is reviewed now, where that review fails, and what a finished review looks like. No prototype reaction section is added. Timing fits 45 minutes. No participant name is invented.

## Boundaries

Do not publish the result, send it, or delete anything. Show the guide and wait. Do not install packages or phone a vendor. This skill does not invent users, quotes, or findings. It does not recruit participants or run the interview.
