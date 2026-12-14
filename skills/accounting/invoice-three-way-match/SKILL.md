---
name: invoice-three-way-match
description: >-
  Performs a three-way match narrative from PO, receipt, and invoice lines the
  user pastes. Use when the user asks whether an invoice matches receiving.
license: Apache-2.0
metadata:
  category: accounting
  subshelf: payables
  tags: invoice, three, way, accounting
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Invoice three way match

Performs a three-way match narrative from PO, receipt, and invoice lines the user pastes.

## Steps

1. Align PO, receipt, and invoice quantities and prices from their paste.
2. Flag quantity or price mismatches.
3. Note missing documents.
4. Do not approve payment.
5. End with match, mismatch, or incomplete.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: PO 10 units @ $5. Receipt 10 units. Invoice 10 units @ $5.50.

Agent: Qty matches. Price PO $5 vs invoice $5.50 mismatch. Result: mismatch.

## Boundaries

Do not approve, pay, or alter the PO.
