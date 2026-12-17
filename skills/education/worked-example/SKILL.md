---
name: worked-example
description: >-
  Turns one solved problem the user supplies into a full worked example and a
  faded copy with the last step left blank. Use when the user asks for a worked
  example or a faded example for practice. It does not add a fact the solution
  did not state.
license: Apache-2.0
metadata:
  category: education
  subshelf: practice
  tags: worked, example, practice, education
  added: "2026-12-14"
  featured: false
---

# Worked example

Write one worked example and one faded copy from a solution the user already has.

## Steps

1. Confirm the problem, the solution steps in the user's order, and who the learner is. If the solution is missing, ask. Do not solve a new problem.
2. Write the full example by numbering those steps and keeping the user's result on the last line. Do not insert a rule, a formula, or a number they did not use.
3. Write a faded copy that repeats every step except the last. Replace the last step with a blank and the result the learner should reach, copied from the solution.
4. If the solution has only one step, the faded copy is that step left blank. Say that a longer fade was not possible.
5. Validate that every numbered line traces to the solution, and that the faded copy does not reveal the last step.

## Example

User: Problem is 3 times 4. Steps they gave: three groups of four, then 4 + 4 + 4 = 12. The learner is a beginner.

Agent: The full example has both steps and ends at 12. The faded copy shows "three groups of four" and leaves the sum blank, with the target result 12 named as what the learner should reach. No extra factor is added.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide. It does not grade a learner.
