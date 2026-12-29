---
name: uncertainty-and-units
description: >-
  Checks units and writes an uncertainty note from measurements the user
  supplies. Use when the user asks whether a result is dimensionally consistent,
  how to report a plus-or-minus, or which inputs dominate the uncertainty.
license: MIT
metadata:
  category: education
  subshelf: assessment
  tags: uncertainty, units, education
  added: "2026-12-28"
  featured: false
  source: import
  author: K-Dense Inc.
  authorUrl: "https://github.com/K-Dense-AI"
  authorKind: organization
  curator: Brandon
  upstream: K-Dense-AI/scientific-agent-skills
  upstreamCommit: cf1d86a151032053f89089b79f24642240b754cb
  upstreamPath: skills/uncertainty-and-units/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 K-Dense Inc.
---

# Uncertainty and units

Do this one job: a unit check and an uncertainty note from measurements the user supplied. Adapted from `K-Dense-AI/scientific-agent-skills` at commit `cf1d86a15103` (MIT). Copyright (c) 2025 K-Dense Inc.

A reported number without its unit is incomplete. An uncertainty the notes did not state stays unknown.

## Steps

1. Confirm the quantity, the unit, and any uncertainty the user supplied. If a unit or a measured value is missing, ask. Do not invent a conversion factor, a coverage factor, or a calibration figure.
2. Write the measurement model in the user's terms: which inputs combine, and which unit the result should carry. Mark a missing input unknown.
3. Check that every term in the model can carry the stated unit. If two terms cannot share a unit, stop and name the mismatch. Do not convert unless the user supplied the conversion.
4. For each input that has an uncertainty, copy the estimate, the stated uncertainty, and whether the notes call it a repeatability, a certificate, or a guess. Convert a certificate's expanded uncertainty only when the notes state the coverage factor.
5. Combine uncertainties only with the rule the user named, or with a simple independent sum-of-squares when they asked for that and stated the inputs are independent. If correlation is unknown, say so and do not invent a covariance.
6. Report the result with the unit and the uncertainty the notes support. Round only as far as the stated uncertainty allows. Validate that every number in the note appears in the paste, and that a missing uncertainty stays labeled unknown.

## Example

User: Length 12.0 cm, stated uncertainty 0.2 cm. Width 3.0 cm, uncertainty not stated. Area requested in cm^2.

Agent: The model is area = length times width, unit cm^2. Length carries 0.2 cm. Width has no stated uncertainty, so the area uncertainty stays unknown. No conversion is applied.

## Boundaries

Do not install a units library, fetch a constants table, or invent a measurement. Show the note and wait. This skill does not diagnose an instrument fault the notes did not show.
