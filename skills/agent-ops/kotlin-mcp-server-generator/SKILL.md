---
name: kotlin-mcp-server-generator
description: >-
  Drafts a Kotlin MCP server with typed tools and an in-memory test. Use when
  the user wants a new MCP server in Kotlin for tools they name. The user
  installs the SDK.
license: MIT
metadata:
  category: agent-ops
  subshelf: connectors
  tags: kotlin, mcp, server, agent
  added: "2026-12-08"
  featured: false
  source: import
  author: "GitHub, Inc."
  authorUrl: "https://github.com/github"
  authorKind: organization
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: ddc1b0bf3722e2e08edf8178bf9a53b7b72f3268
  upstreamPath: skills/kotlin-mcp-server-generator/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# Kotlin MCP server

Do this one job: a Kotlin MCP server draft. Adapted from `github/awesome-copilot` at commit `ddc1b0bf3722` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm each tool the user wants, with its inputs, its output, and whether it only reads. If a tool is missing those, ask. Do not add a tool they did not name.
2. Draft one Gradle Kotlin project in the reply: a server object, one typed function per tool, a short docstring, and an error for a bad input. Mark a read-only tool as read-only.
3. Name the official MCP Kotlin SDK in a dependency block. Do not run an installer and do not phone a registry.
4. Draft one in-memory test per tool in the reply. The test calls the tool and checks the returned value. It does not open a port.
5. Validate that every drafted tool matches a request, and that a tool which writes or removes data is not marked read-only.

## Example

User: One tool, divide, two doubles, returns a double. It must fail when the divisor is zero. It only computes.

Agent: A server draft with a divide tool that fails when the divisor is zero, and a test that calls divide(6.0, 3.0) and expects 2.0. The reply names the SDK and says the user installs it. No install command is run.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
