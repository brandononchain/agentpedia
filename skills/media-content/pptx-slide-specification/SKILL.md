---
name: pptx-slide-specification
description: >-
  Writes a coordinate-explicit JSON specification for an editable slide deck
  from the titles, figures, and layout limits the user supplies. Use when the
  user asks for a slide spec, a layout tree, or a repair of overlapping or
  undersized slide objects.
license: MIT
metadata:
  category: media-content
  subshelf: scripts
  tags: slides, pptx, layout
  added: "2026-12-30"
  featured: false
  source: import
  author: Seth Hobson
  authorUrl: "https://github.com/wshobson"
  authorKind: person
  curator: Brandon
  upstream: wshobson/agents
  upstreamCommit: 6bd882757248cbe78282d8625b61fec169bf3045
  upstreamPath: plugins/pptx-deck-creation/skills/pptx-slide-specification/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2024 Seth Hobson
---

# PPTX slide specification

Do this one job: write one coordinate-explicit slide specification from the content the user supplied. Adapted from `wshobson/agents` at commit `6bd882757248` (MIT). Copyright (c) 2024 Seth Hobson.

## Steps

1. Confirm the slide size, the slide titles, and the content that must appear. If the content is missing, ask. Do not invent a figure, a quote, or a source.
2. Give each slide a stable id, a message-led title, and a reading order. Put the supplied content into native text, shape, line, table, or image objects.
3. Place every object with an explicit inch box, font size, color, and z-index. Keep body text at 9 pt or larger. Shorten or split content before reducing type.
4. Keep normal content inside the safe margin and above the footer. Only a background object may be full bleed. Give a meaningful image alt text.
5. Record a source reference on any sourced claim. Leave a claim out when the source was not supplied.
6. Validate the spec: every object has an id, a positive box, and content from the user, and no renderer is asked to invent placement after the fact.

## Example

User: One 13.333 by 7.5 inch slide. Title: "Lint gate". Body: "Every listed skill scores 100." Footer: "agentpedia.sh".

Agent: The spec has one slide id, the supplied title and sentence, a footer object, and inch boxes inside the safe margin. No extra metric is added.

## Boundaries

Do not publish the result, send it, or delete anything. Show the spec and wait. Do not install packages or phone a vendor. This skill does not invent slide content, figures, or sources. It does not overwrite a deck file unless the user asks.
