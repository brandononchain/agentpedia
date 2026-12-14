---
name: claim-packet-checklist
description: >-
  Builds a claim packet checklist from codes, dates, and attachments the user
  lists. Use when the user asks what is missing before a claim can be filed.
license: Apache-2.0
metadata:
  category: healthcare-ops
  subshelf: claims
  tags: claim, packet, checklist, healthcare-ops
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Claim packet checklist

Builds a claim packet checklist from codes, dates, and attachments the user lists.

## Steps

1. List CPT/HCPCS and ICD codes they provided without adding codes.
2. Check dates of service and provider ids they named.
3. List attachments they said are required.
4. Flag each missing item.
5. End with complete or incomplete for filing prep.

## Example

User: DOS 2026-12-01, CPT 99213, ICD Z00.00, NPI on file, need CMS-1500 and superbill. No attachment yet.

Agent: Codes and DOS present. Attachments: CMS-1500 and superbill missing. Incomplete for filing prep.

## Boundaries

Do not submit a claim or invent a diagnosis code.
