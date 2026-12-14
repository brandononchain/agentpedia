---
name: record-timeline-summary
description: >-
  Builds a chronological summary from health records or notes the user pastes.
  Use when the user wants a timeline of supplied records without interpretation.
license: Apache-2.0
metadata:
  category: clinical-notes
  subshelf: summaries
  tags: record, timeline, summary, clinical-notes
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Record timeline summary

Builds a chronological summary from health records or notes the user pastes.

## Steps

1. Order events by dates the user supplied. Ask if dates conflict.
2. Quote medications, visits, and labs only as written.
3. Label gaps where pages are missing.
4. Do not infer a diagnosis or explain a symptom.
5. End with timeline complete for supplied pages or incomplete.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: 2024-01 visit: BP 128/78. 2024-06 lab: A1C 5.6. 2025-02 visit: med list metformin 500 mg. No diagnosis stated in the paste.

Agent: 2024-01 BP 128/78. 2024-06 A1C 5.6. 2025-02 metformin 500 mg on med list. No diagnosis in source. Timeline complete for pasted facts.

## Boundaries

Do not diagnose, prescribe, or tell the user what a number means clinically.
