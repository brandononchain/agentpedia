---
name: markdown-mermaid-writing
description: >-
  Writes a Markdown note and Mermaid diagrams from structure the user supplies.
  Use when the user asks for a workflow, relationship, timeline, or schema
  diagram in Markdown, or for a text alternative beside that diagram.
license: MIT
metadata:
  category: docs-writing
  subshelf: repository
  tags: markdown, mermaid, writing, docs
  added: "2026-12-25"
  featured: false
  source: import
  author: K-Dense Inc.
  authorUrl: "https://github.com/K-Dense-AI"
  authorKind: organization
  curator: Brandon
  upstream: K-Dense-AI/scientific-agent-skills
  upstreamCommit: e4e38c16181e688f379e7fbe287a9fae882b447d
  upstreamPath: skills/markdown-mermaid-writing/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2025 K-Dense Inc.
---

# Markdown Mermaid writing

Do this one job: a Markdown note with Mermaid diagrams from structure the user supplied. Adapted from `K-Dense-AI/scientific-agent-skills` at commit `e4e38c16181e` (MIT). Copyright (c) 2025 K-Dense Inc.

## Steps

1. Confirm the document purpose, the nodes and edges or steps the user named, and the destination format. If the structure is missing, ask. Do not invent a system, a metric, or a citation.
2. Draft one Markdown note with a single title. Put each structural diagram in a Mermaid fence. Keep measured charts, exact geometry, and publication figures out of Mermaid.
3. Give each diagram a short title and a text alternative a reader can follow without the picture. Label a synthetic value as synthetic.
4. Use only relationships the user stated. If a step, owner, or direction is missing, mark it unknown instead of filling it.
5. Check that every node in a diagram appears in the note, and that the note does not claim a renderer the user did not name.
6. Validate that every box and arrow traces to the supplied structure, and that gaps stay labeled unknown.

## Example

User: Methods note for a two-step intake: receive a CSV, then write a summary. No owner named. Destination: a Markdown README.

Agent: The note has one title and a Mermaid flowchart with Receive CSV then Write summary. The owner stays unknown. No chart of invented counts is added.

## Boundaries

Do not publish the note, send it, or install a renderer. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent systems, metrics, or files the user did not provide.
