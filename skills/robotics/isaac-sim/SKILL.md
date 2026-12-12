---
name: isaac-sim
description: >-
  Writes an Isaac Sim scene smoke-test checklist from stated assets. Use when
  the user asks to verify USD or URDF assets in Isaac before a training or GPU
  job, without starting a live run.
license: Apache-2.0
metadata:
  category: robotics
  subshelf: simulation
  tags: isaac, sim, robotics
  added: "2026-12-12"
  featured: false
  source: import
  author: robotics-agent-skills contributors
  authorUrl: "https://github.com/arpitg1304"
  authorKind: person
  curator: Brandon
  upstream: arpitg1304/robotics-agent-skills
  upstreamCommit: ab403ef170a4d03e6aae318200ede1025cbf1d35
  upstreamPath: skills/isaac-sim/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright 2026 robotics-agent-skills contributors
---

# Isaac Sim

Write a scene smoke-test checklist from assets the user names. Adapted from `arpitg1304/robotics-agent-skills` at commit `ab403ef170a4` (Apache-2.0). Copyright 2026 robotics-agent-skills contributors. Do not start Isaac Sim or a GPU job.

## Steps

1. List the assets they supplied (USD stage, URDF/MJCF import, robot config names). Ask when the Isaac version is required and missing.
2. Draft smoke checks: asset opens, articulation roots resolve, actuators they named have limits, and sensors they named exist on the expected links.
3. Note headless versus GUI only if they stated a target. Do not invent driver or GPU requirements they did not give.
4. Record who may press run later and that this checklist stops before launch.
5. Validate every asset name against their text. End with ready or not ready. Not ready if no asset path or robot name is present.

## Example

User: Isaac 4.5. Stage `warehouse.usd` with Franka URDF import `franka_panda`. Need joint limits on arm actuators and a wrist camera prim. Checklist only; no GPU run tonight.

Agent: Version: 4.5. Assets: warehouse.usd, franka_panda. Checks: open stage; resolve articulation; confirm arm actuator limits; find wrist camera prim. Gate: no launch. Ready. The checklist does not start Isaac Sim.

## Boundaries

Do not launch Isaac, allocate a GPU, or download Nucleus assets. Do not invent USD paths the user did not provide.
