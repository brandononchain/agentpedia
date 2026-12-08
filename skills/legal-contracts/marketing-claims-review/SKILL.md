---
name: marketing-claims-review
description: >-
  Lists claims in marketing copy the user pastes, marks which ones the paste
  substantiates, and suggests a rewrite. Use when the user asks to check a
  landing page, an email, an ad, or a tagline. This is not legal advice.
license: Apache-2.0
metadata:
  category: legal-contracts
  subshelf: clauses
  tags: claims, marketing, copy, legal
  added: "2026-12-02"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/claude-for-legal
  upstreamCommit: 4a6c651889c97cc9140580363c73e0eb17379c2b
  upstreamPath: product-legal/skills/marketing-claims-review/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Marketing claims review

This is not legal advice. Do this one job: a claim check on copy the user pasted. Adapted from `anthropics/claude-for-legal` at commit `4a6c651889c9` (Apache-2.0). Copyright Anthropic

## Steps

1. Say this is not legal advice before the review. Confirm the asset (page, email, ad, or tagline) and any proof the user attached. Ask for a missing paste instead of fetching a site.
2. Quote every sentence that asserts a fact, makes a comparison, or promises a result. Leave pure puffery out of that list and say so.
3. For each quoted claim, mark the type (factual, comparative, implied, or absolute) and whether substantiation is in the paste: yes with the line, or unknown. Do not cite a statute, a case, or a platform rule the user did not supply.
4. Suggest a shorter line when the claim is stronger than the proof in the paste. For a one-line asset, the suggestion is the rewritten line. For a long asset, list the lines to change.
5. Check the claim against a product fact only when the user supplied that fact. If they did not, write "product fact not supplied."
6. Do not mark the copy cleared to publish. End with ready to revise, or blocked on proof that is not in the paste.
7. Validate the draft against that list: every quote is from the paste, and the gaps stay labeled unknown.

## Example

User: Tagline: "The only payroll export agencies need. Cuts close time by 40%." No study is attached. The product exports one CSV.

Agent: "The only" is an absolute claim with no proof in the paste. "40%" is a factual claim with no proof in the paste. Suggested line: "Exports a payroll CSV for agencies." Product fact supplied: one CSV. This is not legal advice, and the tagline is not cleared to publish.

## Boundaries

Do not clear the copy for publication. This is not legal advice. Do not add a governing-law clause or a citation they did not paste. Show the draft and wait.
