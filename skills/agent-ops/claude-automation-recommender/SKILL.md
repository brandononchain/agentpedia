---
name: claude-automation-recommender
description: >-
  Recommends a short list of Claude Code automations from the repository facts
  the user supplies. Use when the user asks which hooks, skills, subagents, or
  MCP servers would help a project. It does not install a plugin or change
  settings.
license: Apache-2.0
metadata:
  category: agent-ops
  subshelf: connectors
  tags: claude, automation, agent
  added: "2026-12-31"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/claude-plugins-official
  upstreamCommit: c9308d8f85c0dd11919e9c9620743e5246980241
  upstreamPath: plugins/claude-code-setup/skills/claude-automation-recommender/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Claude automation recommender

Do this one job: recommend a short list of Claude Code automations from the repo facts the user supplied. Adapted from `anthropics/claude-plugins-official` at commit `c9308d8f85c0` (Apache-2.0). Copyright Anthropic.

## Steps

1. Confirm the languages, the repeated chores, and any tools already in use. If the repo facts are missing, ask. Do not invent a test runner or a deploy target.
2. Recommend at most two items in each asked-for category: hooks, skills, subagents, plugins, or MCP servers. If the user named one category, stay in that category and offer up to five.
3. Tie each recommendation to a chore the user named. Say what the automation would do and what it would not do.
4. Prefer a skill or a hook already described by the repo over a new connector. Do not recommend installing a server the user did not ask to consider.
5. Validate the list: every item maps to a supplied fact, the counts stay inside the limits above, and nothing was installed.

## Example

User: A Next.js repo. The repeated chore is checking that `npm run build` still passes after a skill change. No MCP servers today. Ask only for skills and hooks.

Agent: One skill that runs the stated build check, and one hook that runs after a skill edit. No MCP server is recommended. Nothing is installed.

## Boundaries

Do not install a plugin, edit settings, or invent a workflow the user did not describe. Show the recommendations and wait.
