---
name: privacy-policy
description: >-
  Drafts a privacy-policy outline from product, data, and jurisdiction notes
  the user supplies, and marks clauses that need a lawyer. Use when the user
  asks for a privacy policy draft or a list of data-practice statements. This
  is not legal advice.
license: MIT
metadata:
  category: legal-contracts
  subshelf: clauses
  tags: privacy, policy, legal
  added: "2026-12-24"
  featured: false
  source: import
  author: Pawel Huryn
  authorUrl: "https://github.com/phuryn"
  authorKind: person
  curator: Brandon
  upstream: phuryn/pm-skills
  upstreamCommit: 9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef
  upstreamPath: pm-toolkit/skills/privacy-policy/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2026 Pawel Huryn
---

# Privacy policy

This is not legal advice. Do this one job: a privacy-policy draft from facts the user supplied. Adapted from `phuryn/pm-skills` at commit `9af7bfd0bc47` (MIT). Copyright (c) 2026 Pawel Huryn.

## Steps

1. Confirm the product name, company name, contact, data types, and jurisdiction the user supplied. If a required fact is missing, ask. Do not visit a website, invent an address, or infer a data type from a product category.
2. List the data the notes say the product collects: entered by the user, collected automatically, or received from a named third party. Mark an unstated category unknown.
3. Draft plain-language sections for collection, use, sharing, retention, and user requests, using only those notes. Do not add a practice the user did not describe.
4. Name the jurisdiction the user stated. Do not decide that GDPR, CCPA, or another law applies beyond what they said. Mark a legal conclusion as needing a lawyer.
5. Flag every clause that needs legal review, including children's data, health data, payment data, or a cross-border transfer if those appear in the notes.
6. Validate that every data type and contact in the draft appears in the user's notes, and that the draft says it is not legal advice.

## Example

User: Product: Northline Notes. Company: Northline LLC. Contact: privacy@examplecorp.com. Data: account email and note text. Jurisdiction: United States. No analytics vendor named.

Agent: The draft covers email and note text only. Analytics stays unknown. The United States is recorded as the stated jurisdiction, not as a legal conclusion. The draft says it is not legal advice and needs a lawyer before use.

## Boundaries

This is not legal advice and not a recommendation to publish. Do not publish the policy, send it, or scrape a product site. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent a company fact, a vendor, or a legal duty the user did not provide.
