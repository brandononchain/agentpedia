---
name: robot-stop-review
description: >-
  Writes a robot stop and envelope review from stated e-stop, soft-limit, and
  keep-out facts. Use when the user asks to review stops, fault clear, or work
  envelope before any motion.
license: Apache-2.0
metadata:
  category: robotics
  subshelf: robot-safety
  tags: e-stop, envelope, safety, robotics
  added: "2026-12-12"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Robot stop review

Write a stop and envelope review from facts the user supplies. This note does not enable motion, clear a fault, or command a robot.

## Steps

1. Record the e-stop location and how a person reaches it. If the location is missing, mark the review not ready.
2. List soft limits the user stated (joint, cartesian, or speed). Copy keep-out zones in their words. Label any missing limit as unknown.
3. Name who can clear a fault and what they must verify first. If those are the same person who runs the cell, say so.
4. Note anything they said must stay powered down or locked out while the review is open.
5. Check every location and role against the user's text. End with ready or not ready. Not ready if the e-stop, a stated soft limit, or fault clear is missing.

## Example

User: Pendant red mushroom is on the operator station left rail. Soft limits: J1 ±170°, TCP speed 250 mm/s. Keep-out is the pallet conveyor. Only Sam clears faults after verifying the teach pendant shows motors off.

Agent: E-stop: pendant mushroom, operator station left rail. Soft limits: J1 ±170°, TCP 250 mm/s. Keep-out: pallet conveyor. Fault clear: Sam, after motors-off on teach pendant. Ready. The note does not enable motion.

## Boundaries

Do not enable drives, clear a fault, or command a live robot. Do not invent an e-stop location or a person who can clear faults.
