---
name: cartographer-tuning
description: >-
  Produces a Cartographer or SLAM tuning checklist from stated map quality
  issues. Use when the user reports bad loop closures, drifted maps, or noisy
  submaps and wants a tuning plan before changing live SLAM.
license: Apache-2.0
metadata:
  category: robotics
  subshelf: perception-slam
  tags: cartographer, tuning, slam, robotics
  added: "2026-12-12"
  featured: false
  source: import
  author: Michael Wimble
  authorUrl: "https://github.com/wimblerobotics"
  authorKind: person
  curator: Brandon
  upstream: wimblerobotics/ros2-copilot-skills
  upstreamCommit: 46d1a54b83c9632aac3c01174c23385052da9b26
  upstreamPath: cartographer-tuning/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright 2026 Michael Wimble
---

# Cartographer tuning

Produce a SLAM tuning checklist from map quality issues the user states. Adapted from `wimblerobotics/ros2-copilot-skills` at commit `46d1a54b83c9` (Apache-2.0). Copyright 2026 Michael Wimble. Do not change a running Cartographer node.

## Steps

1. Record the symptom (drift, failed loop closure, noisy submaps) and the sensor topics or bag they named. Ask if the symptom is unclear.
2. Map the symptom to the pipeline stage they implicated: scan match insert, submap finish (`num_range_data`), or pose-graph constraints.
3. List ordered checks using only parameters or observations they mentioned. Label unknowns instead of inventing Cartographer Lua values.
4. Note whether the next run is offline bag replay or live mapping, and who may edit the config.
5. Validate the checklist against their facts. End with ready or not ready. Not ready if the symptom or sensor source is missing.

## Example

User: Indoor 2D lidar on `/scan`. Map doubles corridors after long loops. Loop closures rarely fire. Will replay a bag offline.

Agent: Symptom: corridor doubling, rare loop closures. Sensor: /scan. Focus: constraint builder / loop closure, then submap finish rate. Next run: offline bag. Gate: user edits config. Ready. The checklist does not retune a live robot.

## Boundaries

Do not restart SLAM on a robot, overwrite maps, or invent Lua parameters the user did not discuss. Show the checklist and wait.
