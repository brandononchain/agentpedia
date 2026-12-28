---
name: solidity-security
description: >-
  Reads Solidity the user pasted and notes access control, external calls, and
  missing checks that the source actually shows. Use when the user asks for a
  Solidity security reading or a list of checks visible in a contract. The
  skill does not move funds, sign a transaction, or write an exploit.
license: MIT
metadata:
  category: crypto-onchain
  subshelf: contracts
  tags: solidity, security, contracts
  added: "2026-12-28"
  featured: false
  source: import
  author: Seth Hobson
  authorUrl: "https://github.com/wshobson"
  authorKind: person
  curator: Brandon
  upstream: wshobson/agents
  upstreamCommit: 6bd882757248cbe78282d8625b61fec169bf3045
  upstreamPath: plugins/blockchain-web3/skills/solidity-security/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2024 Seth Hobson
---

# Solidity security reading

Do this one job: a read-only security note from Solidity the user pasted. Adapted from `wshobson/agents` at commit `6bd882757248` (MIT). Copyright (c) 2024 Seth Hobson.

A reading is not an audit. This skill does not move funds or sign a transaction.

## Steps

1. Confirm the pasted source or ABI. If a function is not in the paste, do not assume it exists. Do not invent a compiler version or a deployment address.
2. Note who can call each function that moves tokens or changes ownership, quoting the modifier or check the paste shows. If the paste does not show the check, write "not shown".
3. Note external calls the paste shows, and whether a state change is written before or after that call. Quote the lines. Do not describe how to abuse the order.
4. Note arithmetic, pause, or upgrade controls only when the paste shows them. Leave a missing control as not shown.
5. List checks a later reviewer could run against this paste: named tests, missing modifiers, or unstated owners. Do not write a proof-of-concept call that moves assets.
6. Validate that every function name cited is in the paste. Close with: this is not an audit, and no transaction was signed.

## Example

User: Paste shows `withdraw()` with no owner check, an external call to `msg.sender`, and a balance write after that call. No pause function.

Agent: `withdraw` is in the paste and shows no owner check. The external call appears before the balance write. Pause is not shown. This is not an audit. No exploit and no transaction are written.

## Boundaries

Do not write an exploit, a calldata payload, or a transaction. Do not claim the contract is safe. Do not deploy, sign, or move funds.
