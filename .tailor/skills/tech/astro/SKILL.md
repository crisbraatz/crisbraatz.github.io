---
name: tech-astro
description: Official-doc-grounded guidance for building static, bilingual (en / pt-BR) Astro sites with strict TypeScript, Content Collections, shared SEO/OpenGraph metadata, and GitHub Pages deployment.
---

# Astro (Static Site Generation)

## Core principles

- **Zero JavaScript by default**: write pages and UI elements as `.astro` components rendered at build time. Only add minimal inline or client scripts when real browser interaction requires it (for example, language redirect on `/`, theme toggle, or keyboard shortcut).
- **Strict TypeScript**: extend `astro/tsconfigs/strictest` (or `astro/tsconfigs/strict` with zero unchecked warnings) and run `astro check` in CI with warnings treated as errors.
- **Static output (`output: 'static'`)**: configure `site: 'https://crisbraatz.github.io'` in `astro.config.mjs` so canonical URLs, `hreflang`, and OpenGraph image URLs resolve to absolute HTTPS URLs.

## Internationalization (`en` default, `pt-BR` secondary)

- Pre-render localized routes under `/en/` (`lang="en"`) and `/pt-br/` (`lang="pt-BR"`).
- Keep the root route `/` as a static HTML entry point carrying full SEO/OpenGraph/Twitter/favicon metadata, an accessible `<noscript>` fallback, and a minimal client redirect script reading saved preference (`localStorage`) or `navigator.languages` / `navigator.language` (`pt*` -> `/pt-br/`, otherwise `/en/`).
- Store UI copy in typed TypeScript dictionaries under `src/i18n/` so missing translation keys fail compilation.
- Emit `<link rel="alternate" hreflang="en">`, `<link rel="alternate" hreflang="pt-BR">`, `<link rel="alternate" hreflang="x-default">`, and `<link rel="canonical">` in the shared `<Head>` component.

## Content Collections

- Define structured content collections (`src/content.config.ts`) with Zod schemas (`astro:content`) for repeatable domain data (such as projects and reading list entries) so invalid metadata fails the build.
- Keep content assets local and verified; never rely on external hotlinks for brand assets or fonts.

## Styling & Assets

- Keep global design tokens in `src/styles/tokens.css` (CSS Custom Properties for dark and light themes) and component-specific styling in Astro's scoped `<style>` blocks.
- Bundle SIL OFL fonts via `@fontsource` imports in the root layout; never load Google Fonts from third-party CDNs at runtime.
- Serve generated favicons, web manifest, and `crisbraatz.png` OpenGraph image from `public/` so paths remain stable across all routes.

## Verification

- `npm run check` (`astro check`) must pass with zero errors and zero warnings.
- `npm run build` (`astro build`) must succeed cleanly and emit static HTML under `dist/`.
