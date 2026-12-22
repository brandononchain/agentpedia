---
name: writing-skills
description: >-
  Drafts or revises a SKILL.md from a job the user describes, then checks that
  the draft has a trigger, numbered steps, an example, and a validation check.
  Use when the user asks to create a skill, edit an existing skill, or verify a
  skill before sharing it.
license: MIT
metadata:
  category: skill-authoring
  subshelf: writing
  tags: writing, skills, skill-authoring
  added: "2026-12-22"
  featured: false
  source: import
  author: Jesse Vincent
  authorUrl: "https://github.com/obra"
  authorKind: person
  curator: Brandon
  upstream: obra/superpowers
  upstreamCommit: 522986dabe61efd8bee711a6ffe30df679cf6195
  upstreamPath: skills/writing-skills/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Jesse Vincent
---

# Writing skills

Do this one job: a SKILL.md draft for one job the user named. Adapted from `obra/superpowers` at commit `522986dabe61` (MIT). Copyright (c) 2025 Jesse Vincent.

## Steps

1. Confirm the job, the trigger, and the finished output. If any of those is missing, ask. Do not invent a second job or a vendor install step.
2. Write frontmatter with a hyphenated name and a third-person description that says what the skill does and when to use it.
3. Write numbered steps an agent can follow. Put long reference material aside and keep one realistic example in the body.
4. Add a validation step that says how to tell the work is done. Name the boundary the skill will not cross.
5. Read the draft against that list: name, description, steps, example, validation, and no credential, no pipe-to-shell, and no machine-specific path.
6. Show the draft and wait. Do not publish it or open a pull request in this skill.
7. Validate that the draft does one job, and that every example fact came from the user.

## Example

User: Write a skill that turns a pasted incident timeline into a short note. Trigger: the user asks for an incident note. Do not page anyone.

Agent: A SKILL.md named incident-note with a third-person description, numbered steps, one example from a pasted timeline, and a check that every timestamp came from the paste. No paging step.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
