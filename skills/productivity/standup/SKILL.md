---
name: standup
description: >-
  Formats notes the user supplies into yesterday, today, and blockers. Use when
  the user is preparing a daily standup update.
license: Apache-2.0
metadata:
  category: productivity
  subshelf: meetings
  tags: standup, meetings, productivity
  added: "2026-12-02"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: 7c79abd1e3d642ae1c56c128d65c9e818d121c33
  upstreamPath: engineering/skills/standup/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Standup

Do this one job: a standup update. Adapted from `anthropics/knowledge-work-plugins` at commit `7c79abd1e3d6` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the date and the notes the user supplied. Ask for a missing fact instead of pulling tickets, commits, or chat the user did not paste.
2. Put completed work under yesterday. Put intended work under today. Put anything that stops today under blockers, with the person who can help when the notes name that person.
3. Keep each line short enough to say aloud. Attach a ticket id only when the notes include it.
4. Leave a section empty and labeled "nothing stated" when the notes do not cover it. Do not invent a task to fill the section.
5. Validate the draft against the notes. Drop a line that was only implied.

## Example

User: Yesterday I shipped the auth migration and reviewed three pull requests. Today I want the rate-limit test. Blocked on the API owner, Jordan, for the new quota.

Agent: Yesterday: auth migration shipped; three pull requests reviewed. Today: rate-limit test. Blocker: quota, and Jordan is the person named. No ticket ids, because none were in the notes. The update is not posted.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. Do not invent commits, tickets, or blockers the user did not mention.
