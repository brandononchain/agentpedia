---
name: iso-standards-readiness
description: >-
  Organizes readiness evidence the user supplies for a named ISO standard,
  without certifying, accrediting, or quoting clause text. Use when the user
  asks which documents they already hold, which gaps remain, or how
  certification and laboratory accreditation differ. This is not legal advice.
license: MIT
metadata:
  category: security-compliance
  subshelf: evidence
  tags: iso, standards, readiness, security
  added: "2026-12-25"
  featured: false
  source: import
  author: K-Dense Inc.
  authorUrl: "https://github.com/K-Dense-AI"
  authorKind: organization
  curator: Brandon
  upstream: K-Dense-AI/scientific-agent-skills
  upstreamCommit: e4e38c16181e688f379e7fbe287a9fae882b447d
  upstreamPath: skills/iso-standards-readiness/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 K-Dense Inc.
---

# ISO standards readiness

This is not legal advice and not a certification. Do this one job: a readiness-evidence list from documents the user supplied. Adapted from `K-Dense-AI/scientific-agent-skills` at commit `e4e38c16181e` (MIT). Copyright (c) 2025 K-Dense Inc.

Covered names, when the user names one: ISO 13485, ISO 14971, ISO/IEC 17025, and ISO 15189. A standard they did not name stays out of scope.

## Steps

1. Confirm the standard, the declared scope, and the documents or notes the user supplied. If the standard or the evidence list is missing, ask. Do not look up clause text, invent a document, or decide that a rule applies.
2. Name the lane the user declared: certification, laboratory accreditation, regulator inspection, or unknown. Organizations are certified. Laboratories are accredited. Do not treat one lane as a substitute for another.
3. Inventory only the controlled documents, records, owners, and dates the user listed. A procedure title is not evidence that the activity happened.
4. For each supplied item, write what a reader can verify from it. Mark a missing owner, date, or sample record unknown.
5. End with the gaps: a named scope item with no supplied evidence. Do not fill a gap with a template, a percentage, or a claim of readiness.
6. Validate that every row traces to the user's list, that no ISO or IEC clause text was quoted, and that the draft says it is not legal advice and not a certification.

## Example

User: Standard: ISO/IEC 17025. Scope: one calibration lab. Evidence: a March equipment list and a blank CAPA form. No sample records. Lane not stated.

Agent: Two rows from the supplied list. The equipment list can show what was named in March. The blank CAPA form is not a completed record. Sampled implementation stays unknown. The lane stays unknown. The note says this is not accreditation and not legal advice.

## Boundaries

This is not legal advice, not a certification, and not an accreditation. Do not retrieve or reproduce ISO or IEC clause text. Do not file a submission or email an auditor. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent documents, owners, or files the user did not provide.
