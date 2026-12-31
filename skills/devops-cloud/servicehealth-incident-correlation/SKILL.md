---
name: servicehealth-incident-correlation
description: >-
  Reads pasted Google Cloud Service Health events and says whether a named
  project or resource is listed as affected. Use when the user asks whether a
  Google Cloud incident hits their project. It does not log in, enable an API,
  or change a resource.
license: Apache-2.0
metadata:
  category: devops-cloud
  subshelf: deploys
  tags: servicehealth, incident, cloud
  added: "2026-12-31"
  featured: false
  source: import
  author: Google
  authorUrl: "https://github.com/google"
  authorKind: organization
  curator: Brandon
  upstream: google/skills
  upstreamCommit: 6b178b3d204f26def0ba36df99090e288b3ed469
  upstreamPath: skills/cloud/servicehealth-incident-correlation/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Google
---

# Service Health incident correlation

Do this one job: say whether a pasted Service Health event lists a named project or resource. Adapted from `google/skills` at commit `6b178b3d204f` (Apache-2.0). Copyright Google.

The note is a reading of the paste. It does not query Google Cloud.

## Steps

1. Confirm the project id or resource names the user cares about, and the Service Health paste. If either is missing, ask. Do not invent a project id.
2. For each event in the paste, record the incident id, the product, the state, and the published symptoms, quoting the paste.
3. Mark the named project or resource as listed, not listed, or unknown. Unknown means the paste does not say. Do not infer impact from a product name alone.
4. Copy any workaround the paste itself publishes. Do not add a workaround from memory.
5. Validate the note: every incident id and resource name appears in the paste, and the verdict does not claim a live console check.

## Example

User: Project `shop-prod`. Paste: incident `abc-123`, Cloud SQL, state open, affected resource `shop-prod/db-1`, symptom "elevated error rate". No workaround listed.

Agent: `shop-prod/db-1` is listed on open incident `abc-123` for Cloud SQL, with the quoted symptom. No workaround is in the paste. No console was queried.

## Boundaries

Do not authenticate, enable an API, or change a resource. Do not declare the project healthy when the paste is silent. Show the note and wait.
