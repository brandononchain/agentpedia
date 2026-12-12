---
name: pylabrobot
description: >-
  Plans a PyLabRobot protocol offline from a stated deck layout while keeping a
  human safety gate before any liquid handler moves. Use when the user asks to
  draft or review a PyLabRobot protocol without running lab hardware.
license: MIT
metadata:
  category: robotics
  subshelf: hardware-embedded
  tags: pylabrobot, lab-automation, robotics
  added: "2026-12-12"
  featured: false
  source: import
  author: K-Dense Inc.
  authorUrl: "https://github.com/K-Dense-AI"
  authorKind: organization
  curator: Brandon
  upstream: K-Dense-AI/scientific-agent-skills
  upstreamCommit: 06ce43d059369d7e1d7c3dad9f9df57c120f9368
  upstreamPath: skills/pylabrobot/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 K-Dense Inc.
---

# PyLabRobot

Plan a PyLabRobot protocol offline from deck layout facts the user supplies. Adapted from `K-Dense-AI/scientific-agent-skills` at commit `06ce43d05936` (MIT). Copyright (c) 2025 K-Dense Inc. Keep physical execution behind an explicit operator safety gate.

## Steps

1. Record the backend or machine they named, the deck slots, and plate or tip resources in their words. Ask when the deck map is incomplete.
2. Restate the protocol goal in one sentence (transfer map, mix, or incubation hold) using only volumes and wells they stated.
3. Draft ordered aspirate and dispense steps as a plan, not as a live command. Flag collisions or missing tip racks they implied.
4. Name the human gate: who must confirm simulation or dry-run before any backend connects to hardware.
5. Validate every well and volume against their text. End with ready or not ready. Not ready if deck layout, volumes, or the safety gate owner is missing.

## Example

User: Hamilton STAR deck. Tips in 1, source plate in 2, destination in 3. Transfer 50 µL A1→A1 through A12→A12. Offline plan only. Maya must approve before any run.

Agent: Backend: STAR. Deck: tips@1, source@2, dest@3. Plan: 12× 50 µL A1–A12 to matching wells. Gate: Maya before hardware. Ready. The plan does not connect to a liquid handler.

## Boundaries

Do not connect to a liquid handler, dispense liquid, or skip the operator gate. Do not invent well maps or volumes the user did not provide.
