---
name: campaign-plan
description: >-
  Writes a campaign brief from the goal, audience, and dates the user supplies.
  Use when the user is planning a launch, a lead push, or an awareness
  campaign.
license: Apache-2.0
metadata:
  category: marketing
  subshelf: launches
  tags: campaign, launch, brief, marketing
  added: "2026-12-02"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: 7c79abd1e3d642ae1c56c128d65c9e818d121c33
  upstreamPath: marketing/skills/campaign-plan/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# Campaign plan

Do this one job: a campaign brief. Adapted from `anthropics/knowledge-work-plugins` at commit `7c79abd1e3d6` (Apache-2.0). Copyright Anthropic

## Steps

1. Confirm the goal, the audience, and the dates the user supplied. Ask for a missing one instead of inventing it. Budget, proof points, and past results are optional.
2. Write a one-sentence summary and a primary objective. A numeric target appears only when the user stated the number.
3. Restate the audience in the user's words, including where they spend time only if the user said so.
4. Write one core message and up to four supporting lines tied to pains the user named. Leave proof blank when no proof was supplied.
5. Pick channels from owned, earned, or paid only as far as the audience note supports. For each channel, say why it fits and whether the effort is low, medium, or high. Skip a budget split when no budget was given.
6. Lay the dates the user gave into a week-by-week list: piece, channel, and dependency. Do not assign an owner the user did not name.
7. Validate the draft against that list: every claim traces to the user, and the gaps stay labeled unknown.

## Example

User: Goal is signups for the agency plan. Audience is ops leads who already read the changelog. Launch is the first Monday in March. No budget and no past conversion rate. Differentiator: the export they asked for in support.

Agent: Objective: signups, target number unknown. Audience: ops leads who read the changelog. Message: the export they asked for. Channel: the changelog, because that is where the user said the audience already is. Paid ads are omitted. Budget is omitted. The March date is a week label, not a spend plan. The brief is not posted.

## Boundaries

Do not publish the result, send it, or schedule it. Show the draft and wait. Do not install packages or phone a vendor. Do not invent a conversion rate, a budget, or a channel the user did not mention.
