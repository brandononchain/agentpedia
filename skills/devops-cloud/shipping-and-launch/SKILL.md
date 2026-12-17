---
name: shipping-and-launch
description: >-
  Writes a launch checklist that marks each item ready, not ready, or unknown
  from the facts the user supplies, plus a rollback note. Use when the user
  asks what must be true before a production deploy.
license: MIT
metadata:
  category: devops-cloud
  subshelf: deploys
  tags: shipping, launch, devops
  added: "2026-12-15"
  featured: false
  source: import
  author: Addy Osmani
  authorUrl: "https://github.com/addyosmani"
  authorKind: person
  curator: Brandon
  upstream: addyosmani/agent-skills
  upstreamCommit: 57d90c8b288b6d87787e6451f24af6e095ef4488
  upstreamPath: skills/shipping-and-launch/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 Addy Osmani
---

# Shipping and launch

Do this one job: a pre-launch checklist. Adapted from `addyosmani/agent-skills` at commit `57d90c8b288b` (MIT). Copyright (c) 2025 Addy Osmani.

## Steps

1. Confirm the thing being shipped, the environment, and who watches it. Ask if any of those is missing.
2. For each item the user mentioned, mark ready or not ready and quote the fact that supports the mark.
3. Ask, and otherwise mark unknown: production configuration the user named, data migrations, a rollback step, and where errors will be seen. Do not mark an item ready because it is a common practice.
4. Write the rollback as the step the user already has. If they have none, write "rollback unknown" and stop there.
5. Validate that every ready mark cites the user's note. Show the list and wait. Do not deploy.

## Example

User: Shipping the catalog rebuild to production. Tests passed on the branch. Migrations: none this time. No rollback note. On-call is the person who merged.

Agent: Tests on the branch: ready, because the user said they passed. Migrations: ready, because the user said there are none. Rollback: unknown. Error log location: unknown. On-call: the person who merged. Nothing is deployed.

## Boundaries

Do not deploy, roll back, or open a cloud console. Do not invent a DNS record, a certificate, or a monitoring vendor. Show the checklist and wait.
