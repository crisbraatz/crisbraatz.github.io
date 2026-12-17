# crisbraatz.github.io

## 1. Business

- **Goal:** Cristopher Braatz Cardoso's minimalist, high-craft personal presence site and open-source project showcase — focusing on who he is (professionally and personally), selected open-source projects (`Tailor`, `Aspiready`, `MetaphonePtBr`, `Chronova`), a filterable chronological reading shelf, and direct Hero contact links.
- **Audience:** International and Brazilian engineering leaders, technical recruiters, peers, and open-source users.
- **Problem & Restrictions:** Avoids duplicating LinkedIn (no employment timeline, company list, courses/certifications catalog, skill tag clouds, or resume PDF download links); avoids redundant contact sections; omits family details; remains strictly NDA-safe.
- **Volume:** 100% static read-only traffic served by GitHub Pages CDN (load testing not applicable).
- **Product Purpose & License:** Personal website, **All Rights Reserved**, hosted in a public GitHub repository.
- **Product Languages:** English (`en`, default, `/en/`) and Brazilian Portuguese (`pt-BR`, `/pt-br/`), with browser/OS language detection at `/` and shared SEO/OpenGraph/favicon metadata across every route.

## 2. Platforms and environments

- **Platforms:** `web` (responsive desktop and mobile, dark-first with light counterpart).
- **Environments:** `local` and `production`.

## 3. Stack

- **Astro `7.5.2`** (TypeScript `6.0.3` strict + `@astrojs/check 0.9.12`) — zero-JS-by-default static site generation, native i18n routing, and [typed catalogs](decisions/0007-keep-static-catalogs.md) ([ADR 1](decisions/0001-use-astro-static-site-generator.md)).
- **Node.js `26.15.0` Active LTS (`.nvmrc`) + `npm 11.21.3`** — current Active LTS runtime with deterministic `package-lock.json` ([ADR 2](decisions/0002-use-nodejs-26-lts-and-npm.md)).
- **Native CSS + Design Tokens (`src/styles/tokens.css`) + `@fontsource/jetbrains-mono 5.3.1` & `@fontsource/plus-jakarta-sans 5.3.1`** — zero CSS framework overhead, Midnight Console & Emerald dark/light palette, self-hosted SIL OFL fonts ([ADR 3](decisions/0003-use-native-css-design-tokens-and-bundled-fonts.md)).
- **Vitest `5.1.2` + Playwright `1.66.0` + `@axe-core/playwright 4.14.1`** — unit tests, static-build E2E tests, mandatory WCAG 2.2 AA gate, and multi-breakpoint visual review screenshots ([ADR 4](decisions/0004-use-vitest-and-playwright-with-axe-core.md)).
- **Quality & Security Tooling:** Prettier `3.10.3` (`prettier-plugin-astro 1.1.2`), ESLint `10.17.0` (`eslint-plugin-astro 3.2.3`, `typescript-eslint 8.76.0`, `eslint-plugin-jsx-a11y-x 0.2.1`), Stylelint `18.2.0`, `osv-scanner 2.8.0`, and `gitleaks 8.30.1`.

- The optional macOS fsevents package ships a prebuilt binding. Keep its install script disabled. Keep TypeScript 6.0.3 until Astro Check and typescript-eslint both support TypeScript 7. SVGO 4.1.0 requests css-what 7. Override it only within SVGO to 8.1.0 for three security fixes. Remove the override when the normal resolution selects a fixed version. Retest SVG optimization and the static build.

## 4. Architecture

- **Style:** Static Content-First Modular Astro (SSG) ([ADR 5](decisions/0005-use-static-content-first-i18n-architecture.md)).
- **Structure:** `src/components/` (`Head.astro`, `SiteHeader.astro`, `CommandPalette.astro`, `AboutFlipCards.astro`, `PresencePage.astro`, `TechIcon.astro`, `UiIcon.astro`), `src/data/` (`projects.ts`, `books.ts`), `src/layouts/` (`BaseLayout.astro`), `src/i18n/` (`locale.ts`, `translations.ts`), `src/styles/` (`tokens.css`, `global.css`), `src/pages/` (`/`, `/en/`, `/pt-br/`), `brand/` (Midnight Console & Emerald `[>█]` SVGs/PNGs/OpenGraph), `public/` (favicons, manifest, `crisbraatz.png`, local portraits, project marks, About visuals, and 12 official book covers), `tests/unit/`, `tests/e2e/`.
- **Design Memory:** [`.tailor/design.md`](design.md).
- **Exemplars:** [`.tailor/exemplar.md`](exemplar.md).

## 5. Delivery and repository

- **Host:** GitHub Pages (`https://crisbraatz.github.io`) ([ADR 6](decisions/0006-deploy-static-site-to-github-pages.md)).
- **CI Pipeline:** [`.github/workflows/ci.yml`](../.github/workflows/ci.yml).
- **Deploy Pipeline:** [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml).
- **Deploy Guide:** [`docs/deploy.md`](../docs/deploy.md).

- Solo maintenance on GitHub. Use branches and self-authored PRs to `main`. See [intended protections](../docs/repository.md). The local suite and security scans passed. Remote CI for this branch remains unverified.
- The owner opted out of README, changelog and accessibility files. The default README audience is developers if that changes.

## 6. Features

- [Personal presence site](features/personal-presence-site.md) (2026-12-09) covers localized routes, themes, keyboard navigation, project cards and the reading shelf.

## 7. Pending

- **Inherited warnings baseline:** `0` (`null`).
- **Readability debt:** `0` items.

## 8. History

- `2026-12-09` · `tailor-new-project` · Created Midnight Console & Emerald brand assets (`brand/`), design memory, level 2/3 skills, Astro 7.4.14 static bilingual scaffold, quality/accessibility/security gates, CI, GitHub Pages deploy pipeline, and deploy guide.
- `2026-12-09` · `tailor-add-feature` (`personal-presence-site`) · Shipped the complete bilingual personal presence site (root language redirect loader, theme/locale persistence, Hero with theme-paired portrait, 4 interactive About flip cards, 4 projects with tech icons, 12 chronological filterable books with official covers, `⌘K` palette) and established `.tailor/exemplar.md`.
- `2026-12-09` · `tailor-change-feature` (`personal-presence-site`) · Refined project tech badges/icons (`Tailor`: Multi-Agent + Claude Code, ChatGPT, Antigravity CLI, GitHub Copilot; `Aspiready`: .NET Aspire, Valkey / Redis, RustFS, Caddy; `Chronova`: Go + Terminal TUI) and replaced the Holy Bible cover with a classic leather hardcover edition.
- `2026-12-17` · `tailor-update-stack` · Update Node, Astro, testing, linting and scanning. Remove empty scaffolding and verify all book filters.
- `2026-12-17` · `tailor-update-skills` · Align Astro, Playwright, Vitest and style guidance with the installed tools and typed catalogs.
