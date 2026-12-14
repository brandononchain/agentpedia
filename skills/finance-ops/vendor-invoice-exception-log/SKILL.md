---
name: vendor-invoice-exception-log
description: >-
  Logs invoice exceptions from mismatches the user already found. Use when the
  user asks to organize invoice exceptions before AP review.
license: Apache-2.0
metadata:
  category: finance-ops
  subshelf: invoices
  tags: vendor, invoice, exception, finance-ops
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Vendor invoice exception log

Logs invoice exceptions from mismatches the user already found.

## Steps

1. List invoice ids and exception types they named.
2. Group by vendor if helpful.
3. Record proposed next step only when they stated it.
4. Do not approve payment.
5. End with log ready.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: INV-9 price mismatch; INV-11 missing PO; both vendor Acme. Next: request revised INV-9.

Agent: Acme: INV-9 price mismatch (request revision); INV-11 missing PO. Log ready.

## Boundaries

Do not pay or delete invoices.
