---
name: rust-mcp-server-generator
description: >-
  Sketches a Rust MCP server from the tools and the transport the user names.
  Use when the user asks for a Rust MCP server layout. It does not run a
  toolchain, fetch a crate, or invent a tool the user did not ask for.
license: MIT
metadata:
  category: agent-ops
  subshelf: connectors
  tags: rust, mcp, server, agent
  added: "2026-12-04"
  featured: false
  source: import
  author: "GitHub, Inc."
  authorUrl: "https://github.com/github"
  authorKind: organization
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: 43a11657b19afaa96568f4736a14f80583b8f583
  upstreamPath: skills/rust-mcp-server-generator/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# Rust MCP server generator

Do this one job: a Rust MCP server sketch. Adapted from `github/awesome-copilot` at commit `43a11657b19a` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm the server name, the transport the user asked for, and each tool's name, inputs, and result. Ask when a tool is missing. Do not add a tool to reach a quota.
2. List the files the sketch needs: a crate manifest, a main file, one file per tool, and a test file. Leave the package name as the user stated it.
3. Name the official Rust MCP SDK crate only when the user asked for that SDK. Do not pin a version they did not name, and do not fetch the crate.
4. Say where a secret would be read from the environment. Do not write a token, a key, or a sample credential into the sketch.
5. Validate the draft against that list: every tool is one the user named, the transport matches their choice, and nothing has been installed.

## Example

User: Server name desk. Transport stdio. One tool, list-notes, takes a folder name and returns file names. Package name desk. No version pin.

Agent: Files are a crate manifest, main, a list-notes tool file, and a test file. Transport is stdio. The only tool is list-notes. No crate version and no token. The sketch is not written to disk.

## Boundaries

Do not publish the result, send it, or delete anything. Show the draft and wait. Do not install packages or phone a vendor. This skill does not run a toolchain or invent a tool the user did not name.
