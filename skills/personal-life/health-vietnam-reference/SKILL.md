---
name: health-vietnam-reference
description: >-
  Queries Health Vietnam open clinical calculators, 52 health quizzes, and
  8-language educational guides over read-only MCP without PHI. Use when looking
  up evidence-based health reference guides or Vietnam BHYT facilities.
license: CC-BY-4.0
metadata:
  category: personal-life
  subshelf: health
  tags: health, clinical-calculators, nutrition, mcp, vietnam
  added: "2026-12-23"
  featured: false
  source: inbound
  author: "Health Vietnam"
  authorUrl: "https://github.com/healthvietnam"
  authorKind: organization
  curator: Brandon
---

# Health Vietnam reference

This skill provides informational health reference lookups only. It is not medical advice, not a diagnosis, and not a prescription. All calculator calls use explicit user-supplied inputs over a read-only, zero-PHI endpoint (`https://healthvietnam.com/mcp`).

## Steps

1. State clearly that retrieved materials are educational reference only and do not replace clinical judgment, especially if urgent warning signs appear (advise immediate emergency care such as `115` in Vietnam or `911` in the US).
2. Search Health Vietnam's curated library (`search_medical_guides`) or standardized hubs (`search_medical_hubs`) using only terms and language (`vi`, `en`, `zh`, `th`, `id`, `lo`, `km`, `my`) provided by the user.
3. Run deterministic calculators or quizzes (`run_health_calculator` or `list_health_tools`) across the 60 validated clinical tools and 52 methodology-backed quizzes using only numbers supplied in the conversation. Never invent lab values or vital signs.
4. Look up public clinics, hospitals, or BHYT facilities in Vietnam via `search_medical_facilities` when facility navigation is requested.
5. Verify every cited URL and formula explanation against the returned tool payload and public Methodology Center before replying.

## Example

User: What is the estimated eGFR (CKD-EPI 2021) for a 55-year-old female with serum creatinine 1.1 mg/dL, and where can I read the formula methodology?

Agent: Calls `run_health_calculator` with age 55, female sex, creatinine 1.1 mg/dL, returns the computed educational eGFR value, cites the Health Vietnam eGFR Methodology Center URL, and notes the result is informational only and should be interpreted by a clinician.

## Boundaries

Do not diagnose conditions, prescribe medications, adjust doses, or transmit personally identifiable health information to external logging services.
