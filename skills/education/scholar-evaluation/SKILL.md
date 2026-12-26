---
name: scholar-evaluation
description: >-
  Writes developmental feedback on a scholarly work from a rubric and text the
  user supplies. Use when the user asks for comments on a paper, protocol, or
  draft against criteria they named. It does not rank people or decide hiring,
  tenure, or funding.
license: MIT
metadata:
  category: education
  subshelf: assessment
  tags: scholar, evaluation, education
  added: "2026-12-25"
  featured: false
  source: import
  author: K-Dense Inc.
  authorUrl: "https://github.com/K-Dense-AI"
  authorKind: organization
  curator: Brandon
  upstream: K-Dense-AI/scientific-agent-skills
  upstreamCommit: e4e38c16181e688f379e7fbe287a9fae882b447d
  upstreamPath: skills/scholar-evaluation/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 K-Dense Inc.
---

# Scholar evaluation

Do this one job: developmental feedback on a scholarly work from a rubric the user supplied. Adapted from `K-Dense-AI/scientific-agent-skills` at commit `e4e38c16181e` (MIT). Copyright (c) 2025 K-Dense Inc.

This is not a journal decision and not a personnel review. A journal-style confidential review of a manuscript belongs with the peer-review skill when that is the job.

## Steps

1. Confirm the work, the rubric or criteria, and that the user is authorized to share the text. If the work or the criteria are missing, ask. Do not look the paper up or invent a score.
2. Restate the work's question and main claim in its own words. Mark a missing methods detail unknown.
3. For each supplied criterion, quote the shortest span that speaks to it, or write that the text does not address it. Do not add a criterion the user did not name.
4. Write comments the author can use: what the text shows, what is missing, and one question. Do not assign a grade the rubric did not define.
5. Refuse a request to rank people, or to decide hiring, promotion, tenure, funding, prizes, or sanctions. Offer only comments on the supplied work.
6. Validate that every quote appears in the paste, that no person is ranked, and that gaps stay labeled unknown.

## Example

User: Draft protocol claims a classroom gain. Rubric: clear question, named sample, stated limitation. The paste names the question and a sample of 18. No limitation sentence.

Agent: The question and sample of 18 are quoted. The limitation criterion is a gap. No score is assigned. The note does not rank the author.

## Boundaries

Do not publish the feedback, send it, or upload the manuscript. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent results, scores, or files the user did not provide. It does not rank people or make a hiring, tenure, or funding decision.
