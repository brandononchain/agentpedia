---
name: mujoco-scene-check
description: >-
  Reviews a MuJoCo MJCF or XML scene for missing bodies, bad joints, and unsafe
  actuators before a sim run. Use when the user pastes MJCF and asks to check
  the scene first.
license: Apache-2.0
compatibility: >-
  Python 3.10 or newer for scripts/check_mjcf.py. No network and no extra packages.
metadata:
  category: robotics
  subshelf: simulation
  tags: mujoco, mjcf, simulation, robotics
  added: "2026-12-12"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# MuJoCo scene check

Review the MJCF or XML the user supplies. Flag missing bodies, bad joints, and unsafe actuators. Do not start MuJoCo or talk to hardware.

## Steps

1. Confirm the scene text or file fragment the user pasted. Ask for the missing fragment instead of inventing bodies or actuators.
2. List every body and joint name that appears. Mark orphans: joints that name a parent or child that is not in the scene, and bodies with no joint or freejoint when the user expected motion.
3. Check actuators the user included. Flag torque or force ranges that look unbounded relative to the joint limits they stated, and actuators wired to joints that do not exist.
4. Note contact, geom, and mesh references that point at names not present in the fragment.
5. Validate the findings against the pasted scene only. End with pass, pass with gaps, or fail. Fail if a named joint parent is missing or an actuator targets a missing joint.

## Example

User: MJCF has body `base` and `arm`, hinge joint `shoulder` from `base` to `arm`, actuator `shoulder_motor` on joint `elbow`. No `elbow` joint in the file.

Agent: Bodies: base, arm. Joints: shoulder (base→arm). Actuator shoulder_motor targets missing joint elbow. Fail. Gaps: no freejoint or worldbody note stated. The check does not start MuJoCo.

## Boundaries

Do not launch a simulator, download meshes, or connect to robot hardware. Do not invent missing bodies to make the scene compile.
