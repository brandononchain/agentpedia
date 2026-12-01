---
name: k12-lesson-differentiation
description: >-
  Adapts a lesson the teacher already has so students below, at, and above
  the stated level can do the same objective. Use when the user asks to
  differentiate, tier, or scaffold that lesson. It does not write a new lesson
  and it does not grade a student.
license: Apache-2.0
metadata:
  category: education
  subshelf: lessons
  tags: k12, lesson, differentiation, education
  added: "2026-12-01"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/k12-teacher-skills
  upstreamCommit: 31fd6dbb0c07cb50bb3ce7f62a4135a393bd0e8c
  upstreamPath: plugin/skills/k12-lesson-differentiation/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# K12 lesson differentiation

Do this one job: a differentiated lesson. Adapted from `anthropics/k12-teacher-skills` at commit `31fd6dbb0c07` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the lesson text, the grade, the subject, and which levels the teacher named. Ask for a missing lesson. Do not invent a new lesson from a topic alone.
2. Restate the objective in the teacher's words. Keep that objective the same for every level.
3. For each named level, change the task, the support, or the student product. Say what stays shared so the tiers cannot drift.
4. Leave a level out when the teacher did not ask for it. Do not invent a student's name, a score, or a diagnosis.
5. Show the plan and wait. Do not assign a grade.
6. Validate the draft against that list: every claim traces to the lesson the teacher supplied, and the gaps stay labeled unknown.

## Example

User: Grade 4 fractions. Objective: compare two fractions with the same denominator. The class is below, at, and above that grade. The lesson is a worksheet of eight pairs.

Agent: The objective stays "compare two fractions with the same denominator" on every tier. Below uses four pairs and a denominator chart. At uses the eight pairs. Above uses the eight pairs and explains one comparison in a sentence. No student is named and no grade is assigned.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
