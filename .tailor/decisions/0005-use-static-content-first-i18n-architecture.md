# 5. Use Static Content-First Modular Architecture with Localized Routes

Status: Accepted · 2026-12-09

## Context

The site supports English (`en`, default) and Brazilian Portuguese (`pt-BR`), requires browser/OS language detection at `/` with a minimalist branded loading screen, and must produce rich social preview cards (OpenGraph, Twitter Card, favicons) when any URL (`/`, `/en/`, `/pt-br/`) is shared.

## Decision

Adopt a **Static Content-First Modular Astro (SSG)** architecture with pre-rendered routes `/`, `/en/` (`lang="en"`), and `/pt-br/` (`lang="pt-BR"`), a single shared `<Head>` metadata component (`src/components/Head.astro`), typed UI dictionaries (`src/i18n/`), and Zod-validated Content Collections (`src/content.config.ts`).

## Alternatives

- **Client-side SPA with runtime i18n:** adds client hydration overhead and harms SEO/social-card reliability on static hosting.

## Consequences

- Social crawlers inspecting `/`, `/en/`, or `/pt-br/` all receive complete OpenGraph (`https://crisbraatz.github.io/crisbraatz.png`), canonical, `hreflang`, and favicon metadata in static HTML.
- Clean separation between architecture scaffold and future content features delivered via `tailor-add-feature`.
