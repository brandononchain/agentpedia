---
name: proofread-mechanics
description: >-
  Proofreads mechanics in text the user pastes without rewriting voice. Use when
  the user asks for spelling and grammar fixes only.
license: Apache-2.0
metadata:
  category: writing
  subshelf: edits
  tags: proofread, mechanics, writing
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Proofread mechanics

Proofreads mechanics in text the user pastes without rewriting voice.

## Steps

1. Fix spelling, punctuation, and clear grammar only.
2. Do not rephrase for style unless they asked.
3. List each fix briefly.
4. Leave dialect choices they marked intentional.
5. End with corrected text.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Text: 'Their going to realease the api on friday.'

Agent: Corrected: 'They're going to release the API on Friday.' Fixes: Their→They're; realease→release; api→API; friday→Friday.

## Boundaries

Do not alter meaning or publish the text.
