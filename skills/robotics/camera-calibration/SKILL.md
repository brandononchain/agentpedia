---
name: camera-calibration
description: >-
  Produces a camera calibration checklist and plan from stated camera and target
  facts. Use when the user asks how to calibrate a camera or what capture set to
  collect before intrinsic calibration.
license: Apache-2.0
metadata:
  category: robotics
  subshelf: perception-slam
  tags: camera, calibration, robotics
  added: "2026-12-12"
  featured: false
  source: import
  author: Michael Wimble
  authorUrl: "https://github.com/wimblerobotics"
  authorKind: person
  curator: Brandon
  upstream: wimblerobotics/ros2-copilot-skills
  upstreamCommit: 46d1a54b83c9632aac3c01174c23385052da9b26
  upstreamPath: camera-calibration/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright 2026 Michael Wimble
---

# Camera calibration

Produce a calibration checklist from camera and target facts the user supplies. Adapted from `wimblerobotics/ros2-copilot-skills` at commit `46d1a54b83c9` (Apache-2.0). Copyright 2026 Michael Wimble. Do not open a device or write calibration files.

## Steps

1. Record the camera model or topic, resolution, and lens type the user named. Ask if mono, stereo, or depth is unclear.
2. Copy the calibration target they chose (chessboard, charuco, circles) and the square or marker size they stated. Mark unknown sizes explicitly.
3. Plan capture coverage from their goals: left-right, near-far, tilt, and edge samples. Do not invent a frame count they did not request.
4. List success checks they care about (reprojection error bound, stereo baseline check). Leave unstated metrics as unknown.
5. Validate the plan against their facts. End with ready or not ready. Not ready if camera identity or target size is missing.

## Example

User: Realsense D435 RGB at 1280x720. Chessboard 9x6 with 25 mm squares. Want ~40 frames covering edges. Fail if mean reprojection error above 0.5 px.

Agent: Camera: D435 RGB 1280x720. Target: 9x6 chessboard, 25 mm. Capture: ~40 frames with edge coverage. Pass bar: mean reprojection ≤ 0.5 px. Ready. The plan does not open the camera.

## Boundaries

Do not stream a camera, write a YAML calibration file, or claim an error metric you did not measure. Show the checklist and wait.
