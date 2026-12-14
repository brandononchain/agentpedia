---
name: performance-review-writer
description: >-
  Drafts a self-assessment, a peer review, or upward feedback in STAR form from
  notes the user pastes. Use when the user asks to write a performance review.
  It does not read email or invent an outcome.
license: MIT
metadata:
  category: people
  subshelf: feedback
  tags: performance, review, writer, people
  added: "2026-12-11"
  featured: false
  source: import
  author: "GitHub, Inc."
  authorUrl: "https://github.com/github"
  authorKind: organization
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: 661f6a79af554bc8dde726805b757a35b3a6224a
  upstreamPath: skills/performance-review-writer/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# Performance review writer

Do this one job: one review draft from notes the user already has. Adapted from `github/awesome-copilot` at commit `661f6a79af55` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm the review type (self, peer, or upward), who it is about, and the period. If the type is missing, ask. Do not open a mailbox or a calendar.
2. Use only incidents the user pasted. For each one, write situation, task, action, and result. If the result was not stated, write result unknown. Do not add a metric.
3. Match the tone to the type: evidence for a self-assessment, a specific observation for a peer, and a forward-looking note for upward feedback. Do not diagnose a person or assign a rating the user did not define.
4. End with one growth line only when the user asked for one and supplied the next step. Otherwise omit it.
5. Validate that every project name and number appears in the paste, and that a missing result stays unknown.

## Example

User: Peer review for a designer they worked with on a mobile app. The only note is that the designer cut the handoff from six screens to two. No rating scale was given.

Agent: One STAR block that names the mobile app and the cut from six screens to two. The result line uses that count. No rating and no other project are added.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide. It does not read email, chat, or a personnel file.
