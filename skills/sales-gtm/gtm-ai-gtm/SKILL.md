---
name: gtm-ai-gtm
description: >-
  Drafts a go-to-market note for an AI product the user is selling: the buyer,
  the words used for the product, who owns a failure, and how a variable cost
  shows up in the price. Use when the user asks how to position or price an AI
  product for a buyer they name.
license: MIT
metadata:
  category: sales-gtm
  subshelf: discovery
  tags: ai, gtm, pricing, sales
  added: "2026-12-08"
  featured: false
  source: import
  author: Smit Patel
  authorUrl: "https://github.com/beingsmit"
  authorKind: person
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: ddc1b0bf3722e2e08edf8178bf9a53b7b72f3268
  upstreamPath: skills/gtm-ai-gtm/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# AI product go-to-market

Do this one job: a go-to-market note for one AI product. Adapted from `github/awesome-copilot` at commit `ddc1b0bf3722` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm the product, the buyer, and whether it suggests, assists, or takes an action. Use the user's words for that choice.
2. Write a one-line position: who it is for and what it does, using only claims the user stated.
3. Draft the failure-ownership lines they can say: who watches the agent, who debugs a bad action, and who talks to the customer. Leave a line blank when they did not name an owner.
4. Note how the price should move when usage varies, using only the cost shape the user supplied. If they did not describe cost, write "cost shape not supplied".
5. Validate that no buyer quote, win rate, or price was invented.

## Example

User: The product edits pull requests. The buyer is a platform team. They called it a copilot, not an autonomous agent. Usage swings about tenfold. Nobody is named for the on-call.

Agent: Position line says a copilot that edits pull requests for a platform team. The on-call owner stays blank. The price note says usage varies about tenfold and does not invent a dollar price.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
