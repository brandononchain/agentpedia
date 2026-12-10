---
name: survey-design
description: >-
  Drafts survey questions from a decision the user names, and marks who would
  be left out. Use when the user asks for a customer, pricing, or in-product
  survey. It does not send the survey.
license: MIT
metadata:
  category: product
  subshelf: discovery
  tags: survey, design, product
  added: "2026-12-10"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-market-research/skills/survey-design/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Survey design

Do this one job: a survey draft tied to one decision. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn

## Steps

1. Confirm the decision the answers must inform, who should answer, and whether this is a survey or an interview. If the user wants why in someone's own words from a handful of people, say this is the wrong tool and stop. Do not invent a response rate.
2. Write the research questions first. Then write survey questions that each map to one research question. Drop a question that maps to none.
3. Ask what people did, in short plain questions. Give "none", "other", and "prefer not to answer" as separate options when a closed question needs an opt-out. Use a 5-point scale unless the user named a scale that already exists, such as 0 to 10 for a recommend question.
4. Name who the sample leaves out, in the user's words. If the user did not say who is left out, mark coverage unknown. Add a one-line pilot check: whether a small group finishes, understands, and is the right people.
5. Validate the draft: every survey question cites its research question, and missing facts stay labeled unknown. Do not field the survey.

## Example

User: Decision is whether to keep the end-of-shift card. Ask nurses who used it last week how many handoffs they finished in two minutes. Do not include people who never opened it.

Agent: One research question, one behavior question with ranges that start at 0, and a coverage note that nurses who never opened the card are left out. No survey is sent.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent response counts, quotes, or a vendor form. It does not treat a room poll as a population sample.
