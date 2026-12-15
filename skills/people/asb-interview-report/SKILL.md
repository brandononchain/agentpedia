---
name: asb-interview-report
description: >-
  Turns a round of interview debriefs into one report of what is known,
  disproved, or still untested. Use when the user asks to write up what the
  interviews found. It does not invent a quote, a customer, or a next strategy.
license: CC-BY-4.0
compatibility: >-
  Python 3.10 or newer for scripts/score_interview.py. No network and no extra packages.
metadata:
  category: people
  subshelf: interviews
  tags: asb, interview, report, people
  added: "2026-12-03"
  featured: false
  source: import
  author: Jason Cohen
  authorUrl: "https://github.com/asmartbear"
  authorKind: person
  curator: Brandon
  upstream: asmartbear/asb-skills
  upstreamCommit: fe5c300fb92a36e541ff059ff89e9fe2085c1a88
  upstreamPath: .claude/skills/asb-interview-report/SKILL.md
  upstreamLicense: CC-BY-4.0
  copyright: Copyright Jason Cohen
---

# Interview report

Do this one job: a report of one interview round. Adapted from `asmartbear/asb-skills` at commit `fe5c300fb92a` (CC-BY-4.0). Copyright Jason Cohen

## Steps

1. Confirm the debriefs, the hypotheses, and the questions the user supplied. If a debrief is missing, say so. Do not invent a conversation.
2. Open with a short summary. Each line is one claim, a status of validated, disproved, directional, watch, or untested, and a finding number. Do not add a citation in the summary.
3. Under each finding, quote only words that appear in a debrief and name which debrief they came from. A claim with no quote stays untested.
4. Group the findings under the areas the user asked about, such as who the customer is, positioning, pricing, or product. Stop before recommending the strategy.
5. Validate the draft against that list: every quote is in a supplied debrief, every status matches that evidence, and the gaps stay labeled unknown.

## Example

User: Two debriefs. A said "we export a CSV every Friday." B said "I never open the weekly mail." Hypothesis was that both want a Friday digest. No other notes.

Agent: Summary: F1 validated, one customer exports a CSV on Friday. F2 disproved, the Friday digest is not opened by the second customer. The finding quotes those two lines and cites debrief A and debrief B. No new person and no pricing advice.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
