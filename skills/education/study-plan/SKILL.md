---
name: study-plan
description: >-
  Orders topics the user lists into a study plan that fits the minutes and the
  days they set. Use when the user asks for a study plan, a revision schedule,
  or how to split material across named days. It does not add a topic.
license: Apache-2.0
metadata:
  category: education
  subshelf: lessons
  tags: study, plan, lessons, education
  added: "2026-12-17"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Study plan

Split the topics the user listed across the days and minutes they set. Do not add material.

## Steps

1. Confirm the topics, the total minutes, and the days that are available. If any of those is missing, ask. Do not add a topic, a reading, or a practice set.
2. Keep the user's order. If they gave no order, keep the order they listed and say so.
3. Give minutes only to days they marked available. A day they excluded stays empty. Do not schedule past the last day they named.
4. Each block names the topic, the minutes, and the check they asked for. If they named no check, the check is unknown.
5. Validate that every topic appears once, that the minutes sum to the total they set, and that no new topic appears.

## Example

User: Topics, in order: ratios, then fractions. 60 minutes. Tuesday and Wednesday are available, 30 minutes each. Friday is the exam and is not a study day.

Agent: Tuesday is ratios for 30 minutes. Wednesday is fractions for 30 minutes. Friday is empty. The minutes sum to 60. No extra topic. The check on each block is unknown because none was named.

## Boundaries

Do not grade a learner, invent a fact, or publish the plan. Show the draft and wait.
