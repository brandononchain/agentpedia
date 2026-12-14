---
name: vendor-check
description: >-
  Lists which vendor agreements appear in documents the user pasted, and which
  of MSA, DPA, and SOW are missing. Use when the user asks for a vendor
  agreement status from papers they supplied. This is not legal advice.
license: Apache-2.0
compatibility: >-
  Python 3.10 or newer for scripts/check_vendor.py. No network and no extra packages.
metadata:
  category: legal-contracts
  subshelf: clauses
  tags: vendor, agreement, legal
  added: "2026-12-10"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25
  upstreamPath: legal/skills/vendor-check/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Vendor check

This is not legal advice. Do this one job: a status list of agreements in the documents the user pasted. Adapted from `anthropics/knowledge-work-plugins` at commit `ac1fedc80c31` (Apache-2.0). Copyright Anthropic

## Steps

1. Say this is not legal advice before the list. Confirm the vendor name and the documents in the paste. If the name is ambiguous, ask. Do not search email, chat, or a contract system.
2. For each agreement in the paste, record the type as the document names it, the status words that appear (such as active, expired, or unsigned), and any effective date, end date, or renewal sentence that is actually written. Quote the short phrase. Mark a field unknown when it is absent.
3. Check whether an MSA, a DPA, and a SOW appear. Mark each present only with a quote, otherwise missing. Do not treat a missing document as expired.
4. If the user pasted a date and an end date, say whether that end date is earlier than the date they gave. Do not compute a notice deadline they did not write.
5. Validate the list: every present mark has a quote from the paste, and a missing type stays missing. Do not say the packet is safe to sign.

## Example

User: Vendor is Northwind Hosting. The paste is one MSA titled "Master Services Agreement", status "Active", effective 2024-01-01, end date not stated. No DPA and no SOW. Today is 2026-12-10.

Agent: MSA is present, with those status and effective words, and the end date is unknown. DPA is missing. SOW is missing. This is not legal advice, and the missing documents are not filled in.

## Boundaries

Do not tell the user to sign. Do not publish the result, send it, or delete anything. Show the draft and wait. Do not search an inbox or a vendor portal. A gap stays a gap.
