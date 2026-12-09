# 4. Use Vitest and Playwright with `@axe-core/playwright`

Status: Accepted · 2026-12-09

## Context

Tailor policies require automated unit tests, real-browser E2E verification, mandatory WCAG 2.2 AA accessibility enforcement (`axe-core` failing the build), and multi-breakpoint visual review screenshots (`390`, `768`, `1024`, `1440` px).

## Decision

Use **Vitest `5.1.2`** for pure TypeScript unit tests (`tests/unit/`) and **Playwright `1.65.2`** with **`@axe-core/playwright 4.14.1`** (`tests/e2e/`) running against the built static site via `astro preview`.

## Alternatives

- **Playwright only:** fewer dependencies, but slower feedback loops for pure logic tests (locale resolution, dictionary completeness, schema validation).

## Consequences

- Every route is verified in a real Chromium browser for HTTP 200 status, OpenGraph/favicon metadata, and zero WCAG 2.2 AA violations on every build and CI run.
