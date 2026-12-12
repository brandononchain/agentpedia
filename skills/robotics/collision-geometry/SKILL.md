---
name: collision-geometry
description: >-
  Reviews URDF collision versus visual geometry choices from supplied URDF
  snippets. Use when the user asks whether collision meshes are too heavy or
  wrong before motion planning.
license: Apache-2.0
metadata:
  category: robotics
  subshelf: motion-planning
  tags: collision, geometry, urdf, robotics
  added: "2026-12-12"
  featured: false
  source: import
  author: Michael Wimble
  authorUrl: "https://github.com/wimblerobotics"
  authorKind: person
  curator: Brandon
  upstream: wimblerobotics/ros2-copilot-skills
  upstreamCommit: 46d1a54b83c9632aac3c01174c23385052da9b26
  upstreamPath: collision-geometry/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright 2026 Michael Wimble
---

# Collision geometry

Review collision versus visual geometry in the URDF snippets the user supplies. Adapted from `wimblerobotics/ros2-copilot-skills` at commit `46d1a54b83c9` (Apache-2.0). Copyright 2026 Michael Wimble. Do not start a planner or move a robot.

## Steps

1. Confirm the link names and the collision and visual blocks the user pasted. Ask for a missing link instead of inventing geometry.
2. For each link, note whether collision uses a primitive (box, cylinder, sphere) or a mesh, and whether visual uses a heavier mesh.
3. Flag problems they should fix: collision meshes that match visual triangle counts, concave collision, or wheels that intersect the chassis at stated joint poses.
4. Prefer their stated performance goal. If they want faster planning, recommend primitives only where their snippet still allows it.
5. Validate every recommendation against the pasted URDF. End with pass, pass with gaps, or fail. Fail if a collision geom is missing on a moving link they listed.

## Example

User: Link `forearm` visual is `forearm.stl`. Collision is the same STL. Link `base` collision is a box 0.4 x 0.4 x 0.2. Planning feels slow.

Agent: forearm: visual mesh, collision same mesh — fail for performance; prefer a capsule or box sized from the mesh bounds they did not give (size unknown). base: box collision — pass. Overall: fail until forearm collision is simplified. The review does not run a planner.

## Boundaries

Do not edit files on disk, launch MoveIt, or command motion. Do not invent mesh dimensions the user did not state.
