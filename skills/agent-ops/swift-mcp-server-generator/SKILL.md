---
name: swift-mcp-server-generator
description: >-
  Drafts a Swift MCP server with one typed tool and an in-memory test. Use when
  the user wants a new MCP server in Swift for tools they name. The user
  installs the SDK.
license: MIT
metadata:
  category: agent-ops
  subshelf: connectors
  tags: swift, mcp, server, agent
  added: "2026-12-14"
  featured: false
  source: import
  author: "GitHub, Inc."
  authorUrl: "https://github.com/github"
  authorKind: organization
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: 1db13942ffcb54ad2ebe87ce36d0683a898050e1
  upstreamPath: skills/swift-mcp-server-generator/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# Swift mcp server generator

Do this one job: a Swift MCP server draft. Adapted from `github/awesome-copilot` at commit `1db13942ffcb` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm each tool the user wants, with its inputs, its output, and whether it only reads. If a tool is missing those, ask. Do not add a tool they did not name.
2. Draft the server in the reply: a package manifest that names the MCP Swift SDK, one typed tool function, a short log line on start, and an error for a bad input. Mark a read-only tool as read-only.
3. Draft one in-memory test per tool in the reply. The test calls the tool and checks the returned value. It does not open a port and it does not start a process.
4. Tell the user to install the MCP Swift SDK themselves. Do not run an installer and do not phone a registry.
5. Validate that every drafted tool matches a request, and that a tool which writes or deletes is not marked read-only.

## Example

User: One tool, word count, takes a string, returns an integer. It only reads.

Agent: A server draft with a word-count tool marked read-only, and a test that calls it with "two words" and expects 2. The reply says the user installs the SDK. No install command is run.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent metrics, people, or files the user did not provide.
