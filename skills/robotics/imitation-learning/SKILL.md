---
name: imitation-learning
description: >-
  Drafts an imitation-learning dataset card from stated demos and labels. Use
  when the user asks to document demonstration data, action labels, or train or
  eval splits before training a policy.
license: Apache-2.0
metadata:
  category: robotics
  subshelf: robot-learning
  tags: imitation, learning, dataset, robotics
  added: "2026-12-12"
  featured: false
  source: import
  author: robotics-agent-skills contributors
  authorUrl: "https://github.com/arpitg1304"
  authorKind: person
  curator: Brandon
  upstream: arpitg1304/robotics-agent-skills
  upstreamCommit: ab403ef170a4d03e6aae318200ede1025cbf1d35
  upstreamPath: skills/imitation-learning/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright 2026 robotics-agent-skills contributors
---

# Imitation learning

Draft a dataset card from demonstration and label facts the user supplies. Adapted from `arpitg1304/robotics-agent-skills` at commit `ab403ef170a4` (Apache-2.0). Copyright 2026 robotics-agent-skills contributors. Do not start training or move a robot.

## Steps

1. Record the task name, robot or embodiment, and how demos were collected (teleop, kinesthetic, or other) as the user stated.
2. List observation and action fields they named (images, proprio, absolute vs delta actions). Mark missing fields as unknown.
3. Copy counts: episodes, success or failure labels, and any train, val, or test split they gave. Do not invent a split.
4. Note policy family only if they chose one (behavior cloning, ACT, diffusion). Otherwise leave policy as undecided.
5. Validate the card so every count and label traces to the user. End with ready or not ready. Not ready if task, embodiment, or demo count is missing.

## Example

User: Peg-insert on a Franka. 120 teleop demos, 100 success / 20 fail. Obs: wrist RGB 224 and joint positions. Actions: 7-DoF delta joints. Split 96/12/12. Policy undecided.

Agent: Task: peg-insert, Franka. Demos: 120 teleop (100/20). Obs: wrist RGB 224, joints. Actions: 7-DoF delta. Split: 96/12/12. Policy: undecided. Ready. The card does not launch training.

## Boundaries

Do not download datasets, start GPU jobs, or command a manipulator. Do not invent success rates or episode counts.
