---
name: invoice
description: >-
  Drafts an invoice layout from the parties, line items, dates, and totals the
  user supplies. Use when the user asks for an invoice, a bill, or a payment
  request. It does not invent a tax rate, a retainer, or a payment that was
  not stated, and it does not send the invoice.
license: Apache-2.0
metadata:
  category: finance-ops
  subshelf: invoices
  tags: invoice, finance
  added: "2026-12-31"
  featured: false
  source: import
  author: Open Design contributors
  authorUrl: "https://github.com/nexu-io"
  authorKind: organization
  curator: Brandon
  upstream: nexu-io/open-design
  upstreamCommit: f7894f75dc31e4600f70f4becfbf7a6ce4147381
  upstreamPath: design-templates/invoice/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright 2026 Open Design contributors
---

# Invoice

Do this one job: draft one invoice from the facts the user supplied. Adapted from `nexu-io/open-design` at commit `f7894f75dc31` (Apache-2.0). Copyright 2026 Open Design contributors.

This is bookkeeping support. It is not tax advice, and it does not send the invoice.

## Steps

1. Confirm the sender, the recipient, the invoice number, the invoice date, the due date, and the line items. If a party or a line amount is missing, ask. Do not invent an address, a tax rate, or a currency.
2. Lay out the invoice: a header with the invoice number and dates, From and Bill to, then a line table of description, quantity, unit, and amount.
3. Show a totals block with only the figures the user stated: subtotal, any retainer or tax they named, and total due. A missing figure stays blank.
4. Add payment terms only when the user stated them. Do not add a late fee or a bank detail they did not provide.
5. Validate the draft: each line amount matches quantity times unit when both were given, the total equals the lines the user supplied, and no party or figure was invented.

## Example

User: Invoice 104 from Northwind Studio to Ada Quinn. Date 2026-12-31, due 2027-01-14. One line: design review, 2 hours at 150. No tax. Terms: due in 14 days.

Agent: The draft shows invoice 104, both parties, the one line totaling 300, and a total due of 300. Tax is blank. The 14-day terms are included. Nothing is sent.

## Boundaries

Do not send the invoice, charge a card, or invent a tax rate. Show the draft and wait. This skill does not invent parties, amounts, or payment details the user did not provide.
