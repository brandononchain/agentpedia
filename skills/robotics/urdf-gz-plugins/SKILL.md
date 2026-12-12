---
name: urdf-gz-plugins
description: >-
  Lists Gazebo or gz-sim plugins to add to a URDF or Xacro from stated robot
  needs. Use when the user asks which gz plugins belong on a model before a sim
  bring-up.
license: Apache-2.0
metadata:
  category: robotics
  subshelf: simulation
  tags: urdf, gz, plugins, robotics
  added: "2026-12-12"
  featured: false
  source: import
  author: Michael Wimble
  authorUrl: "https://github.com/wimblerobotics"
  authorKind: person
  curator: Brandon
  upstream: wimblerobotics/ros2-copilot-skills
  upstreamCommit: 46d1a54b83c9632aac3c01174c23385052da9b26
  upstreamPath: urdf-gz-plugins/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright 2026 Michael Wimble
---

# URDF gz plugins

List gz-sim plugins that match the robot needs the user states. Adapted from `wimblerobotics/ros2-copilot-skills` at commit `46d1a54b83c9` (Apache-2.0). Copyright 2026 Michael Wimble. Do not start Gazebo or flash hardware.

## Steps

1. Record the drive type, sensors, and ROS bridge needs the user named. Ask when the sim target (Gazebo Classic vs gz-sim) is unclear.
2. Propose plugins only for those needs (for example diff-drive, joint-state-publisher, imu, lidar). Prefer gz-sim filenames with hyphens and C++ system names they can paste.
3. Note world-level dependencies they must keep (sensors system before sensor plugins) when their needs include sensors.
4. Call out topic names as Gazebo transport until they ask for a ros_gz_bridge mapping. Do not invent bridge YAML.
5. Validate the list against their needs. End with ready or not ready. Not ready if drive type or sim target is missing.

## Example

User: gz-sim Harmonic. Differential drive base, one IMU on `base_link`, want joint states in sim. Will bridge later.

Agent: Plugins: gz-sim-diff-drive-system, gz-sim-joint-state-publisher-system, gz-sim-imu-system (needs world sensors system). Bridge: deferred. Ready. The list does not start gz-sim.

## Boundaries

Do not launch Gazebo, download worlds, or write secrets into plugin blocks. Do not add plugins for sensors the user did not name.
