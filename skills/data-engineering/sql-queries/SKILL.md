---
name: sql-queries
description: >-
  Writes a SQL query from a question, dialect, and schema the user supplies.
  Use when the user asks for a warehouse query, a dialect translation, or a
  CTE or window-function draft that stays inside the named tables.
license: Apache-2.0
metadata:
  category: data-engineering
  subshelf: warehouses
  tags: sql, queries, data
  added: "2026-12-24"
  featured: false
  source: import
  author: Anthropic
  authorUrl: "https://github.com/anthropics"
  authorKind: organization
  curator: Brandon
  upstream: anthropics/knowledge-work-plugins
  upstreamCommit: cda82fc853026cda5cfac488ea6d931cf5c89859
  upstreamPath: data/skills/sql-queries/SKILL.md
  upstreamLicense: Apache-2.0
  copyright: Copyright Anthropic
---

# SQL queries

Do this one job: a SQL query from the question, dialect, and schema the user supplied. Adapted from `anthropics/knowledge-work-plugins` at commit `cda82fc85302` (Apache-2.0). Copyright Anthropic.

## Steps

1. Confirm the question, the dialect, and the schema the user pasted: tables, columns, and types. If any of those is missing, ask. Do not invent a table, a column, or a dialect default.
2. Restate the result grain: one row per what. If the grain is unclear, ask before writing SQL.
3. Write the query with only the named tables and columns. Use dialect syntax the user named, such as `DATE_TRUNC` on Postgres or the matching form on another warehouse.
4. Prefer filters, joins, and aggregates the question requires. Do not add an index, a partition, or a performance claim the user did not ask to review.
5. If the user asked to translate a query, keep the same result grain and name any dialect feature that has no equivalent.
6. Validate that every identifier in the SQL appears in the supplied schema, and that the query answers the stated question without a hidden filter.

## Example

User: Dialect: PostgreSQL. Schema: `orders(id, customer_id, created_at, total_cents)`. Question: total cents per customer for March 2026.

Agent: The query groups `orders` by `customer_id`, filters `created_at` to March 2026, and sums `total_cents`. No extra table is used. The query is not run.

## Boundaries

Do not connect to a warehouse, run the query, or invent a scan cost. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent tables, columns, or files the user did not provide. A plain-language reading of SQL belongs to sql-explain-plain. A scan-cost reading belongs to warehouse-scan-review.
