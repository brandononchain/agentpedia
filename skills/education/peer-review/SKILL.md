---
name: peer-review
description: >-
  Drafts a confidential peer-review note from a manuscript the user is
  authorized to read. Use when the user asks for a review of a paper, protocol,
  or proposal they supplied, and wants claim-to-evidence checks without a grade
  the text did not earn.
license: MIT
metadata:
  category: education
  subshelf: assessment
  tags: peer, review, education
  added: "2026-12-23"
  featured: false
  source: import
  author: K-Dense Inc.
  authorUrl: "https://github.com/K-Dense-AI"
  authorKind: organization
  curator: Brandon
  upstream: K-Dense-AI/scientific-agent-skills
  upstreamCommit: e4e38c16181e688f379e7fbe287a9fae882b447d
  upstreamPath: skills/peer-review/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 K-Dense Inc.
---

# Peer review

Do this one job: a peer-review draft from a manuscript the user supplied. Adapted from `K-Dense-AI/scientific-agent-skills` at commit `e4e38c16181e` (MIT). Copyright (c) 2025 K-Dense Inc.

## Steps

1. Confirm the user is authorized to share the manuscript, and that they pasted the text or the claims to review. If authorization or the text is missing, stop and ask. Do not look the paper up.
2. Restate the question, the design, and the main claim in the manuscript's words. Mark a missing methods detail unknown.
3. Check each major claim against the evidence the manuscript actually reports. Label a claim supported, unsupported, or unknown. Do not invent a statistic, a citation, or a figure.
4. Note methods, sampling, and limitation issues that the text itself shows. Do not assign a venue score or a accept/reject decision.
5. Write the review as comments the user can edit: summary, major points, minor points, and questions for the author. Keep unpublished text confidential.
6. Validate that every quoted claim appears in the paste, and that the draft contains no decision the user did not ask to record.

## Example

User: I am the assigned reviewer. The draft claims a 12% gain and reports n=20 with no control group. No other result is pasted.

Agent: The review restates the 12% claim and n=20. It flags the missing control as a methods gap. It does not recommend accept or reject. No outside paper is cited.

## Boundaries

Do not publish the review, send it, or upload the manuscript. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent results, reviewers, or files the user did not provide.
