---
name: web-design-reviewer
description: >-
  This skill enables visual inspection of websites running locally or remotely
  to identify and fix design issues. Triggers on requests like "review website
  design", "check the UI", "fix the layout", "find design problems". Detects
  issues with responsive design, accessibility, visual consistency, and layout
  breakage. Use when the user asks for a web design reviewer.
license: MIT
metadata:
  category: visual-design
  subshelf: layout
  tags: web, design, reviewer, visual
  added: "2026-12-14"
  featured: false
  source: import
  author: "GitHub, Inc."
  authorUrl: "https://github.com/github"
  authorKind: organization
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: 230ca89f0670b8a598e2f7509236498704e4830c
  upstreamPath: skills/web-design-reviewer/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# Web design reviewer

Do this one job: a web design reviewer. Adapted from `github/awesome-copilot` at commit `230ca89f0670` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm the inputs the user actually supplied. Ask about a missing fact instead of inventing it.
2. Static sites (HTML/CSS/JS)
3. SPA frameworks such as React / Vue / Angular / Svelte
4. Full-stack frameworks such as Next.js / Nuxt / SvelteKit
5. CMS platforms such as WordPress / Drupal
6. Any other web application
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Draft a web design reviewer from the notes in this message. Leave any figure I did not state as unknown.

Agent: A short web design reviewer that uses only those notes, names the gaps, and points at the check that would show it is done.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
