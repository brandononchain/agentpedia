---
name: coordinate-frames-and-tf
description: >-
  Checks a REP-105 frame chain (map, odom, base_link) from stated TF facts the
  user supplies. Use when the user asks to review robot frames, TF parents, or
  a missing transform before navigation.
license: Apache-2.0
compatibility: >-
  Python 3.10 or newer for scripts/check_frames.py. No network and no extra packages.
metadata:
  category: robotics
  subshelf: ros2
  tags: coordinate, frames, tf, robotics
  added: "2026-12-12"
  featured: false
  source: import
  author: Michael Wimble
  authorUrl: "https://github.com/wimblerobotics"
  authorKind: person
  curator: Brandon
  upstream: wimblerobotics/ros2-copilot-skills
  upstreamCommit: 46d1a54b83c9632aac3c01174c23385052da9b26
  upstreamPath: coordinate-frames-and-tf/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright 2026 Michael Wimble
---

# Coordinate frames and TF

Check the map → odom → base_link chain from TF facts the user states. Adapted from `wimblerobotics/ros2-copilot-skills` at commit `46d1a54b83c9` (Apache-2.0). Copyright 2026 Michael Wimble. Do not publish transforms or start a robot.

## Steps

1. List every frame name and parent→child edge the user gave. Ask when a parent is missing instead of inventing one.
2. Compare the chain to REP-105: map parents odom, odom parents base_link (or base_footprint if they use that). Mark gaps.
3. Note rates, delays, or static vs dynamic edges they stated. Flag 0 Hz or "never published" as broken.
4. Record sensor frames they named (laser, camera) and which body frame they attach to.
5. Validate the diagram against their text only. End with pass, pass with gaps, or fail. Fail if map/odom/base_link parentage contradicts REP-105 or a required edge is missing.

## Example

User: Static map→odom from map_server. Continuous odom→base_link from ekf at 50 Hz. Laser `lidar_link` child of `base_link`. No base_footprint.

Agent: Chain: map→odom (static), odom→base_link (ekf 50 Hz). Sensor: lidar_link→base_link. REP-105: pass. Gaps: none stated. The check does not publish TF.

## Boundaries

Do not run ros2 topic or tf2 tools against a live robot. Do not invent a missing map→odom publisher. Show the review and wait.
