---
name: colcon-workspace
description: >-
  Documents a ROS 2 colcon workspace layout and build flags from facts the user
  supplies. Use when the user asks how to lay out or build a colcon workspace
  before changing packages.
license: Apache-2.0
metadata:
  category: robotics
  subshelf: ros2
  tags: colcon, workspace, robotics
  added: "2026-12-12"
  featured: false
  source: import
  author: Michael Wimble
  authorUrl: "https://github.com/wimblerobotics"
  authorKind: person
  curator: Brandon
  upstream: wimblerobotics/ros2-copilot-skills
  upstreamCommit: 46d1a54b83c9632aac3c01174c23385052da9b26
  upstreamPath: colcon-workspace/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright 2026 Michael Wimble
---

# Colcon workspace

Write a workspace layout and build-flag note from facts the user supplies. Adapted from `wimblerobotics/ros2-copilot-skills` at commit `46d1a54b83c9` (Apache-2.0). Copyright 2026 Michael Wimble. Do not run colcon or install packages.

## Steps

1. Record the ROS 2 distro, the workspace root name, and the `src` package list the user gave. Ask for a missing distro instead of inventing one.
2. Note overlay or underlay paths they stated (base install, other workspaces). Mark unstated underlays as unknown.
3. Copy build flags they named (`--symlink-install`, `--packages-select`, cmake args). Do not add flags they did not request.
4. List the build order or package groups they care about, and the check that shows the workspace is ready (for example `colcon list` output they expect).
5. Validate every path and flag against the user's text. End with ready or not ready. Not ready if the distro or at least one package path is missing.

## Example

User: Humble workspace `nav_ws`. Packages in `src/nav2_bringup` and `src/my_costmap`. Build with `--symlink-install` and `--packages-select my_costmap`. Underlay is the system Humble install the user already sourced.

Agent: Distro: Humble. Root: nav_ws. Packages: nav2_bringup, my_costmap. Underlay: system Humble (path as sourced by the user). Flags: --symlink-install, --packages-select my_costmap. Ready. The note does not run colcon.

## Boundaries

Do not run colcon, apt, or rosdep. Do not invent package names or underlay paths. Show the note and wait.
