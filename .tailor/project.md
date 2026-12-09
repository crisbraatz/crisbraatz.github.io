# crisbraatz.github.io

## 1. Business

- **Goal:** Cristopher Braatz Cardoso's minimalist, high-craft personal presence site and open-source project showcase — focusing on who he is (professionally and personally), selected open-source projects (`Tailor`, `Aspiready`, `MetaphonePtBr`, `Chronova`), a curated reading shelf, and direct contact links.
- **Audience:** International and Brazilian engineering leaders, technical recruiters, peers, and open-source users.
- **Problem & Restrictions:** Avoids duplicating LinkedIn (no employment timeline, company list, courses/certifications catalog, skill tag clouds, or resume PDF download links); remains strictly NDA-safe.
- **Volume:** 100% static read-only traffic served by GitHub Pages CDN (load testing not applicable).
- **Product Purpose & License:** Personal website, **All Rights Reserved**, hosted in a public GitHub repository with a protected `main` branch.
- **Product Languages:** English (`en`, default, `/en/`) and Brazilian Portuguese (`pt-BR`, `/pt-br/`), with browser/OS language detection at `/` and shared SEO/OpenGraph/favicon metadata across every route.

## 2. Platforms and environments

- **Platforms:** `web` (responsive desktop and mobile, dark-first with light counterpart).
- **Environments:** `local` and `production`.

## 3. Stack

- **Astro `7.4.14`** (TypeScript `6.0.3` strict + `@astrojs/check 0.9.12`) — zero-JS-by-default static site generation, native i18n routing, and typed Content Collections ([ADR 1](decisions/0001-use-astro-static-site-generator.md)).
- **Node.js `26.14.0` Active LTS (`.nvmrc`) + `npm`** — current Active LTS runtime with deterministic `package-lock.json` ([ADR 2](decisions/0002-use-nodejs-26-lts-and-npm.md)).
- **Native CSS + Design Tokens (`src/styles/tokens.css`) + `@fontsource/jetbrains-mono 5.3.1` & `@fontsource/plus-jakarta-sans 5.3.1`** — zero CSS framework overhead, Midnight Console & Emerald dark/light palette, self-hosted SIL OFL fonts ([ADR 3](decisions/0003-use-native-css-design-tokens-and-bundled-fonts.md)).
- **Vitest `5.1.2` + Playwright `1.65.2` + `@axe-core/playwright 4.14.1`** — unit tests, static-build E2E tests, mandatory WCAG 2.2 AA gate, and multi-breakpoint visual review screenshots ([ADR 4](decisions/0004-use-vitest-and-playwright-with-axe-core.md)).
- **Quality & Security Tooling:** Prettier `3.10.2` (`prettier-plugin-astro 1.1.2`), ESLint `10.16.0` (`eslint-plugin-astro 3.2.3`, `typescript-eslint 8.75.0`, `eslint-plugin-jsx-a11y-x 0.2.1`), Stylelint `18.2.0`, `osv-scanner`, and `gitleaks`.

## 4. Architecture

- **Style:** Static Content-First Modular Astro (SSG) ([ADR 5](decisions/0005-use-static-content-first-i18n-architecture.md)).
- **Structure:** `src/components/` (`Head.astro`), `src/layouts/` (`BaseLayout.astro`), `src/i18n/` (`locale.ts`), `src/styles/` (`tokens.css`, `global.css`), `src/content.config.ts`, `src/pages/` (`/`, `/en/`, `/pt-br/`), `brand/` (Midnight Console & Emerald `[>█]` SVGs/PNGs/OpenGraph), `public/` (favicons, manifest, `crisbraatz.png`), `tests/unit/`, `tests/e2e/`.
- **Design Memory:** [`.tailor/design.md`](design.md).

## 5. Delivery

- **Host:** GitHub Pages (`https://crisbraatz.github.io`) ([ADR 6](decisions/0006-deploy-static-site-to-github-pages.md)).
- **CI Pipeline:** [`.github/workflows/ci.yml`](../.github/workflows/ci.yml).
- **Deploy Pipeline:** [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml).
- **Deploy Guide:** [`docs/deploy.md`](../docs/deploy.md).

## 6. Features

_No product features delivered yet — scaffold only. Planned next features via `tailor-add-feature`:_

- Root `/` browser-language detection redirect to `/en/` or `/pt-br/` with minimalist branded terminal loading screen (centered `crisbraatz` logo + creative terminal loader, no body copy, `<noscript>` fallback).
- Localized presence homepage (`/en/` and `/pt-br/`): Identity (engineering + personal bio), Selected Open-Source Projects (`Tailor`, `Aspiready`, `MetaphonePtBr`, `Chronova`), Reading Shelf, Contact links, Dark/Light theme toggle, and optional `⌘K` quick navigation.

## 7. Pending

- **Inherited warnings baseline:** `0` (`null`).
- **Readability debt:** `0` items.

## 8. History

- `2026-12-09` · `tailor-new-project` · Created Midnight Console & Emerald brand assets (`brand/`), design memory, level 2/3 skills, Astro 7.4.14 static bilingual scaffold, quality/accessibility/security gates, CI, GitHub Pages deploy pipeline, and deploy guide.
