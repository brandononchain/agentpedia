---
name: java-springboot
description: >-
  Reviews a Spring Boot change against the existing project layout, validation,
  and error handling the user shows. Use when the user asks to add or review a
  controller, a service, or a request record in a Spring Boot 3 or 4 app. It
  does not upgrade Boot, Java, or dependencies on its own.
license: MIT
metadata:
  category: dev-tools
  subshelf: review
  tags: java, springboot, review
  added: "2026-12-31"
  featured: false
  source: import
  author: "GitHub, Inc."
  authorUrl: "https://github.com/github"
  authorKind: organization
  curator: Brandon
  upstream: github/awesome-copilot
  upstreamCommit: a76e5d427864407dd014a49602153da65083da3e
  upstreamPath: skills/java-springboot/SKILL.md
  upstreamLicense: MIT
  copyright: "Copyright GitHub, Inc."
---

# Java Spring Boot review

Do this one job: review one Spring Boot change against the project the user showed. Adapted from `github/awesome-copilot` at commit `a76e5d427864` (MIT). Copyright GitHub, Inc.

## Steps

1. Confirm the Boot major version, the files in scope, and the change the user wants. If the version is missing, ask. Do not assume Boot 4.
2. Check structure the paste shows: package by feature, constructor injection, controllers returning DTOs or records rather than entities, and services owning the transaction. Quote the file for each finding.
3. Check validation and errors: Bean Validation on the request type, and one advice that returns ProblemDetail when the project already uses that pattern. Do not invent a handler the paste does not show.
4. Keep Jackson notes tied to the stated Boot version. Boot 4 uses Jackson 3 names; Boot 3 uses Jackson 2 names. Do not mix them.
5. Do not upgrade Spring Boot, Java, or a dependency unless the user asked for that upgrade as its own task.
6. Validate the review: every finding cites a file the user supplied, and the project's own build command is named only as the check they can run.

## Example

User: Boot 3.4. The new `OrderController` returns the `Order` entity. The request record has no `@Valid`. There is already a `@RestControllerAdvice` that returns `ProblemDetail`.

Agent: The controller returns an entity, which this project should replace with a DTO. The request record is missing `@Valid`. The existing advice already returns `ProblemDetail`, so no second handler is added. Boot stays 3.4.

## Boundaries

Do not upgrade the stack, run a migration, or invent a package the user did not show. Show the review and wait.
