---
name: gtm-partnership-architecture
description: >-
  Drafts a partner-program note from the partners, the economics, and the
  build-or-partner question the user states. Use when the user asks how to
  structure a partnership. It does not invent revenue, a tier, or a share.
license: MIT
metadata:
  category: sales-gtm
  subshelf: discovery
  tags: gtm, partnership, architecture, sales
  added: "2026-12-14"
  featured: false
  source: import
  author: Smit Patel
  authorUrl: "https://linkedin.com/in/smitkpatel"
  authorKind: person
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: 1db13942ffcb54ad2ebe87ce36d0683a898050e1
  upstreamPath: skills/gtm-partnership-architecture/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# Gtm partnership architecture

Do this one job: a partnership note from facts the user already stated. Adapted from `github/awesome-copilot` at commit `1db13942ffcb` (MIT). Copyright GitHub, Inc. The upstream skill names Smit Patel as its author.

## Steps

1. Confirm each partner the user named and the question they asked: a program sketch, a tier list, or a build-versus-partner choice. If no partner is named, ask. Do not add a company.
2. For each partner, copy only the economic commitment they stated: spend, a revenue share, or a co-investment. If they stated none, write that the note shows no economic commitment.
3. Copy roadmap work, an executive sponsor, and a distribution path only when the user named them. Leave the line blank otherwise.
4. Answer build-versus-partner only when they asked it, and only by restating the constraint they gave. Do not invent an ARR figure or a tier name.
5. Validate that every commitment traces to the user, and that a blank line stays blank.

## Example

User: One partner, Northwind. They offered a logo swap and no spend. The question is whether that is a partnership. They did not ask build versus partner.

Agent: Northwind is listed with no economic commitment, because a logo swap was the only offer. No tier and no revenue figure are added. Build versus partner is not answered, because they did not ask it.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
