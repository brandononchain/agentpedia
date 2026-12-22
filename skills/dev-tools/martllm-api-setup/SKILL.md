---
name: martllm-api-setup
description: >-
  Points an OpenAI-compatible or Anthropic-compatible client at the MartLLM API,
  keeps the key in the environment, and checks the setup with a model list and
  one small chat call. Use when the user asks to connect a script, SDK, or
  coding tool to MartLLM.
license: Apache-2.0
metadata:
  category: dev-tools
  subshelf: guides
  tags: api, setup, openai-compatible, anthropic-compatible
  added: "2026-12-16"
  featured: false
  source: inbound
  author: "nhocqn"
  authorUrl: "https://github.com/nhocqn"
  authorKind: person
  curator: Brandon
---

# MartLLM API setup

MartLLM (formerly UberLLM) is an API marketplace for chat, image, video and audio models. It accepts the OpenAI and Anthropic wire formats, so most clients work once the base URL and key are set. This skill changes those two settings and checks that they work. It does not create an account or show the key.

MartLLM does not run the models itself. It sends each request to a third-party provider or seller for the requested model, so the prompts go to that provider.

## Steps

1. Have the user put their MartLLM key in the environment variable `MARTLLM_API_KEY`. New keys start with `mart_`. Older keys start with `ull_`, from the old name UberLLM, and keep working. Do not ask for the key in chat, and do not write it into code or a committed file.
2. For an OpenAI-compatible client or SDK, set the base URL to `https://api.martllm.com/v1`. For an Anthropic-compatible client, set it to `https://api.martllm.com`, which serves `/v1/messages`.
3. List the models with `GET https://api.martllm.com/v1/models` and send `Authorization: Bearer $MARTLLM_API_KEY`. Use a model id exactly as the list returns it.
4. Send one small chat request, for example `POST https://api.martllm.com/v1/chat/completions` with the model `deepseek/deepseek-v4-flash` and one user message.
5. Check the result. A working setup returns the model's reply. HTTP 401 with `invalid_api_key` means the key was rejected. HTTP 402 with `insufficient_credits` means the prepaid balance cannot cover the call, and the user can top up from $5. Failed requests cost $0.

## Example

User: Point my OpenAI SDK script at MartLLM and check that it works.

Agent: Sets the client's base URL to `https://api.martllm.com/v1` and reads the key from `MARTLLM_API_KEY`. Calls the models endpoint, then sends one chat completion to `deepseek/deepseek-v4-flash`. Reports the reply text and the HTTP status, and never prints the key.

## Boundaries

Do not invent model ids, prices or keys. Do not store the key in the repository. If the user has no key yet, point them to https://martllm.com/signup.
