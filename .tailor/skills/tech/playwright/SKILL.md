---
name: tech-playwright
description: Official-doc-grounded guidance for Playwright Test E2E suites, automated WCAG 2.2 AA accessibility gates via @axe-core/playwright, metadata verification, and multi-breakpoint visual screenshots against the built static Astro site.
---

# Playwright Test & Accessibility Gate (`@axe-core/playwright`)

## Core principles

- **Test the built output**: run Playwright against `astro preview` (configured via `webServer` in `playwright.config.ts`) so tests verify the exact static HTML, CSS, bundled fonts, and assets that ship to GitHub Pages.
- **WCAG 2.2 AA gate (mandatory)**: run `AxeBuilder` (`@axe-core/playwright`) with `.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])` on every rendered route in both dark and light themes; assert `results.violations` is empty so any accessibility violation fails the build.
- **Accessible locators**: prefer user-facing locators (`getByRole`, `getByLabel`, `getByText`) over CSS class selectors. Never use arbitrary `waitForTimeout` sleeps; rely on Playwright web-first assertions.
- **Metadata & redirect verification**: verify `<title>`, `og:title`, `og:description`, `og:image`, `twitter:card`, `canonical`, `hreflang`, and favicon links exist on `/`, `/en/`, and `/pt-br/`, and verify browser-language redirect behavior using Playwright's `locale` context option.
- **Visual review breakpoints**: when screens change, capture deterministic screenshots at `390`, `768`, `1024`, and `1440` px widths (dark and light themes) into `.tailor/session/screens/` for high-tier visual critique.

## References

Playwright 1.66.0 and @axe-core/playwright 4.14.1. Accessed 2026-12-17.

- <https://playwright.dev/docs/intro>
- <https://playwright.dev/docs/accessibility-testing>
