---
name: tech-vitest
description: Official-doc-grounded guidance for writing fast, deterministic unit tests in Vitest with strict TypeScript for i18n helpers, routing resolution, and content schema validation.
---

# Vitest (Unit Testing)

## Core principles

- **Non-interactive CI execution**: run tests with `vitest run` (`npm run test:unit`) so the process exits cleanly with zero hanging watch processes.
- **Strict TypeScript isolation**: keep unit tests under `tests/unit/**/*.test.ts` and exclude `tests/e2e/**` in `vitest.config.ts` so Vitest never collides with Playwright specs.
- **Pure, deterministic assertions**: test pure logic (language preference detection, locale resolution `en` / `pt-BR`, dictionary completeness, URL/canonical helpers, and Zod schema validation) with explicit inputs and zero reliance on live network calls or wall-clock time.
- **Clear AAA structure**: organize each test with Arrange / Act / Assert separated by blank lines, descriptive test names stating the observable behavior, and targeted assertions (`toBe`, `toEqual`, `toThrow`).
- **Pass with empty suites in scaffold**: configure `passWithNoTests: true` only while the scaffold has zero features, or include minimal structural smoke/health checks once the first feature lands.
