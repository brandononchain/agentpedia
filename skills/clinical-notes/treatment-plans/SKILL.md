---
name: treatment-plans
description: >-
  Formats a clinician-authored treatment-plan draft from decisions and dates
  already supplied, and labels every gap. Use when the user asks to organize a
  care-plan note. It does not diagnose, prescribe, or recommend treatment.
license: MIT
metadata:
  category: clinical-notes
  subshelf: care-plans
  tags: care-plan, documentation, clinical
  added: "2026-12-29"
  featured: false
  source: import
  author: K-Dense Inc.
  authorUrl: "https://github.com/K-Dense-AI"
  authorKind: organization
  curator: Brandon
  upstream: K-Dense-AI/scientific-agent-skills
  upstreamCommit: cf1d86a151032053f89089b79f24642240b754cb
  upstreamPath: skills/treatment-plans/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 K-Dense Inc.
---

# Treatment plans

Do this one job: format a documentation draft of a treatment plan from decisions a clinician already wrote down. Adapted from `K-Dense-AI/scientific-agent-skills` at commit `cf1d86a15103` (MIT). Copyright (c) 2025 K-Dense Inc.

This note is informational documentation only. It is not medical advice, not a diagnosis, and not a prescription. The clinician still owns the plan.

## Steps

1. Confirm that the user supplied a clinician-authored source: the interventions, goals, dates, and the accountable owner. If the source is missing, ask. Do not fill a dose, interval, or diagnosis from general knowledge.
2. Put a visible notice on the draft: DRAFT — NOT MEDICAL ADVICE — DOCUMENTATION-ONLY — AUTHORIZED CLINICIAN SIGN-OFF REQUIRED.
3. Transcribe only the supplied items into sections for owner, interventions, goals, checkpoints, and unresolved items. Keep the source wording. Leave a blank field blank.
4. Refuse requests that ask to diagnose, choose a therapy, change a medication, check an interaction, or judge urgency. Stop and ask for the clinician-authored record, or say the responsible clinician must decide.
5. Keep identifiers out of the example and out of any copied draft unless the user is working in their own authorized local record. Do not send the note to an external service.
6. Validate the draft: every clinical line traces to the supplied source, every gap is labeled unresolved, and the notice is still present.

## Example

User: Format this synthetic note. Owner: Dr. Lee. Intervention written by Dr. Lee: "Continue the home exercise sheet already given." Goal written by Dr. Lee: "Walk to the mailbox without a rest by the 2026-12-30 visit." No medication is listed.

Agent: The draft shows the notice, owner Dr. Lee, the exercise-sheet intervention, and the mailbox goal with the 2026-12-30 checkpoint. Medication is listed as not supplied. No dose or diagnosis is added.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent a diagnosis, a medication, a dose, or a date the source did not state. It does not provide emergency advice.
