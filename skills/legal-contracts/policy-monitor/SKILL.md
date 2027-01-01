---
name: policy-monitor
description: >-
  Compares a pasted privacy policy with practice notes the user supplies and
  lists commitments the notes say have drifted. Use when the user asks whether
  a policy still covers a practice, or wants a drift check. This is not legal
  advice.
license: Apache-2.0
metadata:
  category: legal-contracts
  subshelf: clauses
  tags: privacy, policy, legal
  added: "2027-01-01"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/claude-for-legal
  upstreamCommit: 4a6c651889c97cc9140580363c73e0eb17379c2b
  upstreamPath: privacy-legal/skills/policy-monitor/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Policy monitor

This is not legal advice. Do this one job: compare one pasted privacy policy with practice notes the user supplied. Adapted from `anthropics/claude-for-legal` at commit `4a6c651889c9` (Apache-2.0). Copyright Anthropic.

## Steps

1. Say this is not legal advice. Ask for the policy text and the practice notes if either is missing. Do not fetch a live policy from a URL.
2. From the notes, list data categories, purposes, subprocessors, and locations the user actually named. A missing item stays missing.
3. For each listed item, quote the policy sentence that covers it, or mark it not found in the paste.
4. List policy commitments the notes contradict, with both quotes. Do not rewrite the policy.
5. Validate the drift list: every finding traces to the policy paste and the notes. Do not say the policy is compliant or that it must be updated.

## Example

User: Policy paste says the product stores support tickets and uses one named host. Notes say a new analytics vendor now receives ticket text. The policy does not name that vendor.

Agent: Ticket storage is covered by the pasted sentence. The analytics vendor is not named in the policy. That gap is listed with both quotes. This is not legal advice, and no policy rewrite is drafted.

## Boundaries

Do not publish a new policy, tell the user they are compliant, or invent a practice the notes did not state. Show the drift list and wait.
