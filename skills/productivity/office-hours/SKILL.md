---
name: office-hours
description: >-
  Drafts an office-hours invite, an agenda, or a write-up from the time and
  the questions the user states. Use when the user wants a recurring slot for
  teammates to bring a task. It does not create the calendar event.
license: Apache-2.0
metadata:
  category: productivity
  subshelf: meetings
  tags: office, hours, productivity
  added: "2026-12-01"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/claude-plugins-official
  upstreamCommit: d9e78ca5fbf5333a08959c6a0f0ae8cdda83c938
  upstreamPath: plugins/champion-kit/skills/office-hours/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Office hours

Do this one job: an office-hours draft. Adapted from `anthropics/claude-plugins-official` at commit `d9e78ca5fbf5` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm which draft the user wants: a setup, an agenda, or a write-up of the last session. Ask when they did not say.
2. For a setup, draft a title, how often it repeats, the length, and the day, time, and timezone. Use only values the user gave. Leave a missing value as "not stated". The description asks people to bring a task, not a topic.
3. List attendees only when the user named a person or a group. Otherwise write "attendees not stated".
4. For an agenda or a write-up, use only the questions and answers the user pasted. Leave out who asked.
5. Do not create a calendar event, send a message, or invite anyone. Show the text and wait.
6. Validate the draft against that list: every time, name, and question traces to the user, and the gaps stay labeled unknown.

## Example

User: Set up office hours. Weekly, one hour, Thursday at 14:00 America/Los_Angeles. No attendees yet. People should bring a task.

Agent: Title: Office hours. Weekly, one hour, Thursday 14:00 America/Los_Angeles. Description: bring a task, not a topic. Attendees not stated. The reply is text to paste. No calendar event is created.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
