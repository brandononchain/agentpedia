---
name: java-mcp-server-generator
description: >-
  Drafts a Java MCP server with one class, a Maven sketch, and an in-memory
  test. Use when the user wants a new MCP server in Java for tools they name.
  The user installs the JDK and the SDK.
license: MIT
metadata:
  category: agent-ops
  subshelf: connectors
  tags: java, mcp, server, agent
  added: "2026-12-07"
  featured: false
  source: import
  author: "GitHub, Inc."
  authorUrl: "https://github.com/github"
  authorKind: organization
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: 8d5f0a6ce22af2bf95525d1a547fc59793f5cf9e
  upstreamPath: skills/java-mcp-server-generator/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# Java mcp server generator

Do this one job: a Java MCP server draft. Adapted from `github/awesome-copilot` at commit `8d5f0a6ce22a` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm each tool the user wants, with its inputs, its output, and whether it only reads. If a tool is missing those, ask. Do not add a tool they did not name. This skill is not a Quarkus server, an MCP client, or a server in another language.
2. Draft the reply as a Maven layout: a pom that imports the MCP Java SDK bill of materials on JDK 17, one server class, and one test class. Use Gradle only if the user asked for Gradle, and then say the Gradle file is a sketch with the same tools.
3. In the server class, declare one typed tool per request, a short description, and an error for a bad input. Mark a read-only tool as read-only.
4. Draft one test per tool that constructs the server in memory and checks the returned value. The test does not open a port.
5. Tell the user to install JDK 17 and the SDK themselves. Do not run Maven and do not phone a registry.
6. Validate that every drafted tool matches a request, and that a tool which writes or deletes is not marked read-only.

## Example

User: One tool, divide, two doubles, returns a double. It must fail when the divisor is zero. It only computes. Maven is fine.

Agent: A pom sketch on JDK 17, a server class with a divide tool that fails on a zero divisor, and a test that calls divide(6, 3) and expects 2. The reply says the user installs the JDK and the SDK. Maven is not run.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not invent tools, metrics, or files the user did not provide.
