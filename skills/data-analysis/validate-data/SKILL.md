---
name: validate-data
description: >-
  Checks an analysis the user shares for method, population, metric
  definitions, and whether the conclusion follows the numbers. Use when an
  analysis is about to be shown to someone else.
license: Apache-2.0
metadata:
  category: data-analysis
  subshelf: experiments
  tags: validate, analysis, qa, data
  added: "2026-12-02"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: 7c79abd1e3d642ae1c56c128d65c9e818d121c33
  upstreamPath: data/skills/validate-data/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Validate data

Do this one job: a check of an analysis before it is shared. Adapted from `anthropics/knowledge-work-plugins` at commit `7c79abd1e3d6` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the question the analysis claims to answer, the table or file, the time range, and the conclusion. Ask for a missing piece instead of opening a database.
2. Mark whether the population matches the question. Note an exclusion the write-up does not justify.
3. Quote each metric definition from the write-up. If a stakeholder name for that metric is also in the notes and the two differ, say so.
4. Check the comparison: same window, same cohort rule, same filter. A mismatch is a finding, not a corrected number.
5. Recompute a total only from figures the user pasted. If the pasted figures do not support the conclusion, say the conclusion is not supported. Do not supply a replacement result.
6. Validate the note against the write-up. A check with no source line stays unknown.

## Example

User: "Weekly active agencies rose 20%." Table is March only. The definition says an agency is active if it exported once. The conclusion compares March to "a typical February," and February is not in the paste.

Agent: Question and definition are present. Population is March exporters. The 20% comparison is unknown because February is not in the paste. The conclusion is not supported by the attached table. No replacement percent is invented.

## Boundaries

Do not publish the result or present it as the user's analysis. Show the note and wait. Do not install packages or phone a vendor. Do not invent a row, a baseline, or a cause.
