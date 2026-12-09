# Project Exemplars

Canonical reference files for `crisbraatz.github.io` — one file per layer, representing the quality, typing, accessibility, and styling standard to match on every future change.

| Layer              | Exemplar File                                                                   | Why This File Sets the Standard                                                                                                   |
| ------------------ | ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Domain / i18n      | [`src/i18n/locale.ts`](../src/i18n/locale.ts)                                   | Pure, zero-I/O TypeScript module with narrow literal types (`SupportedLocale`), canonical route maps, and explicit storage keys.  |
| Typed Data Catalog | [`src/data/books.ts`](../src/data/books.ts)                                     | Immutable `readonly` bilingual records, explicit union category types, and verified chronological ordering.                       |
| Page Composition   | [`src/components/PresencePage.astro`](../src/components/PresencePage.astro)     | Semantic HTML landmarks, progressive enhancement with minimal inline vanilla JS, strict WCAG 2.2 AA compliance, and scoped CSS.   |
| Interactive UI     | [`src/components/AboutFlipCards.astro`](../src/components/AboutFlipCards.astro) | Accessible button-based 3D flip cards, theme-paired SVG assets, `prefers-reduced-motion` support, and clean visual composition.   |
| Design Tokens      | [`src/styles/tokens.css`](../src/styles/tokens.css)                             | Midnight Console & Emerald dark-first tokens with verified WCAG AA light-mode counterpart and zero external dependencies.         |
| Unit Tests         | [`tests/unit/locale.test.ts`](../tests/unit/locale.test.ts)                     | Fast, pure Vitest tests covering locale resolution invariants and content/data catalog contracts without filesystem coupling.     |
| E2E & A11y Tests   | [`tests/e2e/presence.spec.ts`](../tests/e2e/presence.spec.ts)                   | Playwright end-to-end tests against the built static bundle covering redirects, persistence, interactive UI, and Axe WCAG 2.2 AA. |
