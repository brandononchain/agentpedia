---
name: ruby-mcp-server-generator
description: >-
  Drafts a Ruby MCP server with one typed tool per request and an in-memory
  test. Use when the user wants a new MCP server in Ruby for tools they name.
  The user installs the gem.
license: MIT
metadata:
  category: agent-ops
  subshelf: connectors
  tags: ruby, mcp, server, agent
  added: "2026-12-11"
  featured: false
  source: import
  author: "GitHub, Inc."
  authorUrl: "https://github.com/github"
  authorKind: organization
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: 661f6a79af554bc8dde726805b757a35b3a6224a
  upstreamPath: skills/ruby-mcp-server-generator/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# Ruby MCP server generator

Do this one job: a Ruby MCP server draft. Adapted from `github/awesome-copilot` at commit `661f6a79af55` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm each tool the user wants, with its inputs, its output, and whether it only reads. If a tool is missing those, ask. Do not add a tool they did not name.
2. Draft the server in the reply: one MCP server object, one class per tool, a short comment, and an error for a bad input. Mark a read-only tool as read-only.
3. Draft one in-memory test per tool in the reply. The test calls the tool and checks the returned value. It does not open a port.
4. Tell the user to install the MCP Ruby gem and the test runner themselves. Do not run an installer and do not phone a registry.
5. Validate that every drafted tool matches a request, and that a tool which writes or deletes is not marked read-only.

## Example

User: One tool, divide, two floats, returns a float. It must fail when the divisor is zero. It only computes.

Agent: A server draft with a divide tool that raises when the divisor is zero, and a test that calls divide(6, 3) and expects 2. The reply says the user installs the gem. No install command is run.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
