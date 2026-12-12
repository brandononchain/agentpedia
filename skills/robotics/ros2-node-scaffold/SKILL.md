---
name: ros2-node-scaffold
description: >-
  Scaffolds a minimal ROS 2 package and node outline from stated language and
  interfaces. Use when the user asks for a new ROS 2 package, node stub, or
  publisher and subscriber skeleton before coding.
license: Apache-2.0
metadata:
  category: robotics
  subshelf: ros2
  tags: ros2, node, package, robotics
  added: "2026-12-12"
  featured: false
  source: import
  author: robotics-agent-skills contributors
  authorUrl: "https://github.com/arpitg1304"
  authorKind: person
  curator: Brandon
  upstream: arpitg1304/robotics-agent-skills
  upstreamCommit: ab403ef170a4d03e6aae318200ede1025cbf1d35
  upstreamPath: skills/ros2/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright 2026 robotics-agent-skills contributors
---

# ROS 2 node scaffold

Scaffold a minimal package and node outline from the language and interfaces the user states. Adapted from `arpitg1304/robotics-agent-skills` at commit `ab403ef170a4` (Apache-2.0). Copyright 2026 robotics-agent-skills contributors. Do not install ROS or run nodes on a robot.

## Steps

1. Record package name, language (rclpy or rclcpp), and ROS 2 distro the user gave. Ask when language or package name is missing.
2. List publishers, subscribers, services, and actions they named, with message types. Mark unknown types explicitly.
3. Outline files only: `package.xml`, build file (`setup.py` or `CMakeLists.txt`), and one node module or source file with empty callbacks matching those interfaces.
4. Note QoS or lifecycle only if they requested it. Do not add DDS or domain settings they did not name.
5. Validate the outline against their interfaces. End with ready or not ready. Not ready if package name, language, or at least one interface is missing.

## Example

User: Humble, rclpy package `battery_watch`. Subscribe `sensor_msgs/BatteryState` on `/battery_state`, publish `std_msgs/Bool` on `/battery_low`. No services.

Agent: Package: battery_watch (rclpy, Humble). Sub: /battery_state BatteryState. Pub: /battery_low Bool. Files: package.xml, setup.py, battery_watch/node.py with empty callbacks. Ready. The scaffold does not run ros2 run.

## Boundaries

Do not apt-install ROS, build with colcon on the user's machine, or launch nodes against hardware. Do not invent message types.
