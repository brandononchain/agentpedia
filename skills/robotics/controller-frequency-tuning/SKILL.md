---
name: controller-frequency-tuning
description: >-
  Writes a controller rate and gain tuning note from stated loop rates and
  symptoms. Use when the user reports a slow or unstable controller and gives
  measured rates before changing gains on hardware.
license: Apache-2.0
metadata:
  category: robotics
  subshelf: controls
  tags: controller, frequency, tuning, robotics
  added: "2026-12-12"
  featured: false
  source: import
  author: Michael Wimble
  authorUrl: "https://github.com/wimblerobotics"
  authorKind: person
  curator: Brandon
  upstream: wimblerobotics/ros2-copilot-skills
  upstreamCommit: 46d1a54b83c9632aac3c01174c23385052da9b26
  upstreamPath: controller-frequency-tuning/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright 2026 Michael Wimble
---

# Controller frequency tuning

Write a rate and gain tuning note from loop rates and symptoms the user states. Adapted from `wimblerobotics/ros2-copilot-skills` at commit `46d1a54b83c9` (Apache-2.0). Copyright 2026 Michael Wimble. Do not change live controller parameters.

## Steps

1. Record the controller name, the commanded rate, and the measured rate or latency they observed. Ask if either rate is missing.
2. Restate the symptom in their words (missed deadlines, oscillation, high CPU).
3. Propose ordered checks tied to those facts: reduce batch or footprint cost, shrink costmap work, disable visualization, or lower a gain they named. Do not invent numeric gains they did not supply.
4. Note the human gate: who may apply the next parameter change and on which machine (sim vs hardware).
5. Validate the note so every number comes from the user. End with ready or not ready. Not ready if the controller name or a measured rate is missing.

## Example

User: nav2 MPPI local controller target 50 Hz, measured 18 Hz, CPU pegged. visualize true. batch_size 3000. Stay in sim. I will edit params.

Agent: Controller: MPPI. Target 50 Hz, measured 18 Hz. Symptom: CPU pegged. Checks: set visualize false; try batch_size 1000–1500; re-measure rate. Gate: user in sim only. Ready. The note does not set parameters on a robot.

## Boundaries

Do not write parameters to a running robot, raise gains on hardware, or claim a rate you did not measure. Show the note and wait.
