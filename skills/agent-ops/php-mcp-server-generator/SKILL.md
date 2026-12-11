---
name: php-mcp-server-generator
description: >-
  Drafts a PHP MCP server and an in-memory test for tools the user names. Use
  when the user wants a new MCP server in PHP. The user installs the SDK.
license: MIT
metadata:
  category: agent-ops
  subshelf: connectors
  tags: php, mcp, server, agent
  added: "2026-12-10"
  featured: false
  source: import
  author: "GitHub, Inc."
  authorUrl: "https://github.com/github"
  authorKind: organization
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: fd7ed59cc7f06e827716d93460fd830fab64a4ac
  upstreamPath: skills/php-mcp-server-generator/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# PHP MCP server generator

Do this one job: a PHP MCP server draft. Adapted from `github/awesome-copilot` at commit `fd7ed59cc7f0` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm each tool the user wants, with its inputs, its output, and whether it only reads. Ask when any of those is missing. Do not add a tool they did not name.
2. Draft the server in the reply: one entrypoint, one class per tool, a short docstring, and an error for a bad input. Mark a read-only tool as read-only. PHP 8.2 is the floor. Do not add a resource or a prompt the user did not ask for.
3. Draft one in-memory test per tool in the reply. The test calls the tool and checks the returned value. It does not open a port.
4. Tell the user to install the official PHP MCP SDK and the test runner themselves. Do not run an installer and do not phone a registry.
5. Validate that every drafted tool matches a request, and that a tool which writes or deletes is not marked read-only.

## Example

User: One tool, divide, two numbers, returns a number. It must fail when the divisor is zero. It only computes. PHP.

Agent: A PHP server draft with a divide tool that throws when the divisor is zero, and a test that calls divide(6, 3) and expects 2. The reply says the user installs the SDK. No install command is run.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent tools the user did not name and does not open a network listener.
