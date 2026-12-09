# 1. Use Astro as the Static Site Generator

Status: Accepted · 2026-12-09

## Context

`crisbraatz.github.io` is a bilingual (`en` / `pt-BR`) static personal presence site hosted on GitHub Pages that prioritizes Core Web Vitals, clean semantic HTML, typed structured content (projects and reading shelf), and minimal client-side JavaScript.

## Decision

Use **Astro `7.4.14`** with static output (`output: 'static'`) and strictest TypeScript (`astro/tsconfigs/strictest` + `@astrojs/check`).

## Alternatives

- **Eleventy (11ty):** lightweight static site generator, but lacks Astro's native typed component ergonomics, built-in i18n routing, and Zod-backed Content Collections.
- **Plain HTML + CSS + Vite:** zero framework abstraction, but requires building layout partials, typed content schemas, and bilingual route generation manually.

## Consequences

- Ships zero JavaScript to the browser by default; scripts are added strictly for targeted interactions (root language redirect, theme toggle, keyboard navigation).
- Type errors and missing localized fields fail `astro check` and CI before deployment.
