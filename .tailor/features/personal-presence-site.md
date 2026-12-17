# Feature: Bilingual Personal Presence Site (`personal-presence-site`)

- **Date:** `2026-12-09`
- **Last Changed:** `2026-12-09` (`tailor-change-feature`)
- **Command:** `tailor-add-feature` / `tailor-change-feature`

## Problem

After scaffolding the Astro repository, `crisbraatz.github.io` still rendered placeholder pages on `/`, `/en/`, and `/pt-br/`. Cristopher needed his full bilingual personal presence site online — showcasing who he is as an engineer and human, his four selected open-source projects with technology icons, a filterable chronological reading shelf with official covers, theme and language persistence, and `⌘K` quick navigation — without duplicating LinkedIn or exposing private/NDA details.

## Solution

Built the complete bilingual static presence site in Midnight Console & Emerald (`Dark` default + `Light` mode) across `/`, `/en/`, and `/pt-br/`:

- **Root language router (`/`)**: detects saved `localStorage` locale (`crisbraatz-locale`) or browser/OS language (`pt*` → `/pt-br/`, otherwise `/en/`), shows a minimalist branded loading screen (`[>█] crisbraatz` + animated terminal blocks, no body copy, `<noscript>` links), and emits complete OpenGraph (`https://crisbraatz.github.io/crisbraatz.png`), Twitter Card, canonical, `hreflang`, and favicon metadata.
- **Sticky Header & `⌘K` Command Palette**: `[>█] crisbraatz` brand link, three focused section links (`About`, `Projects`, `Reading` — no redundant Contact section), `⌘K` native `<dialog>` quick navigation/search palette (with instant open/close, keyboard arrows, Enter, Escape, theme toggle, language switch, and email copy), `EN / PT-BR` locale switcher persisting to `localStorage`, and Dark/Light theme toggle persisting to `localStorage` with a zero-flash boot script.
- **Hero & Identity**: terminal-prompt greeting, positioning headline, concise lead, direct contact actions (Email, GitHub, LinkedIn), and theme-aware portrait (`avatar-dark.jpg` in dark mode, `avatar-light.jpg` in light mode).
- **About with Interactive 3D Flip Cards**: one serious career paragraph followed by four accessible 3D flip cards (single-flipped accordion behavior) featuring playful visuals on the front (Basketball + Los Angeles Lakers + Kobe Bryant portrait; Summer/Ocean/SUP/Diving illustration; Dachshund illustration; Volkswagen 2019 → Audi 2022 → Porsche 2023 crest) and personal copy on the back.
- **Selected Open-Source Projects**: `Tailor` (`Multi-Agent`, `Claude Code`, `ChatGPT`, `Antigravity CLI`, `GitHub Copilot`), `Aspiready` (`.NET Aspire`, `Angular`, `PostgreSQL`, `RabbitMQ`, `Valkey / Redis`, `RustFS`, `Caddy`, `Docker / Podman`, `Playwright`), `MetaphonePtBr` (`.NET`, `C#`, `NuGet`, 50K+ NuGet downloads), and `Chronova` (`Go`, `Terminal TUI`) with official local brand marks, inline SVG tech stack icons, and hover lift transitions.
- **Chronological Filterable Reading Shelf**: 12 curated books ordered chronologically by original first-publication year (`Antiquity` through `2018`) across four balanced categories (`Code`, `Leadership`, `Discipline`, `Perspective`, 3 books each), official bundled cover art (including a classic dark leather gold-foil Holy Bible hardcover) with 3D cover-lift hover, live count badge, and a 4-column desktop grid.

## Flow

1. Visitor lands on `/` → boot script applies saved or OS color theme immediately; root router checks `localStorage` then `navigator.languages` and redirects smoothly to `/pt-br/` or `/en/`.
2. Visitor explores Hero (direct Email/GitHub/LinkedIn links), clicks any of the 4 About cards to flip it in 3D (auto-closing any previously flipped card), inspects the 4 open-source projects with stack icons, and filters the 12-book shelf by category while seeing the live count badge update.
3. Visitor can switch Dark/Light theme, switch `EN / PT-BR` language (both persisted in `localStorage`), or press `⌘K` / `Ctrl+K` for keyboard-first navigation.

## Acceptance Criteria

- AC-1 **Given** a visitor accesses `/` with Portuguese browser settings and no saved preference, **when** the page loads, **then** `/` serves full OpenGraph/favicon HTML metadata, displays the minimalist logo + terminal pulse loader, and redirects to `/pt-br/`.
- AC-2 **Given** a visitor switches language or color theme on `/en/` or `/pt-br/`, **when** they reload or revisit `/`, **then** both preferences persist via `localStorage` with zero theme flash.
- AC-3 **Given** a visitor clicks a card in `#about`, **when** they click a second card, **then** the second card flips open (`aria-pressed="true"`) and the previously opened card automatically flips back (`aria-pressed="false"`).
- AC-4 **Given** a visitor views `#reading` on desktop without filters, **when** the shelf renders, **then** all 12 books appear in chronological first-publication order in a 4-column grid with official local covers, and clicking any category filter updates the visible books and live count badge (`12 books` → `3 books` / `12 livros` → `3 livros`).
- AC-5 **Given** the built static site is audited with Playwright + Axe on `/en/` and `/pt-br/` in both Dark and Light modes, **when** `npm run verify` runs, **then** there are zero WCAG 2.2 AA violations, zero lint/style/type errors, zero warnings, zero OSV issues, and zero secret leaks.

## Verification ledger

| Criterion | Method    | Evidence                                                                                            | Verdict |
| --------- | --------- | --------------------------------------------------------------------------------------------------- | ------- |
| AC-1      | automated | Playwright root metadata and Portuguese redirect tests                                              | passed  |
| AC-2      | automated | Playwright saved language and theme reload checks                                                   | passed  |
| AC-2      | human     | Check for a theme flash on first paint under slow loading                                           | pending |
| AC-3      | automated | Localized presence tests check exclusive flip card selection                                        | passed  |
| AC-4      | automated | Vitest catalog ordering and Playwright desktop columns, category counts and reset in both languages | passed  |
| AC-5      | automated | npm run verify, Axe in both themes and locales, OSV-Scanner and Gitleaks                            | passed  |

## Affected Files

- `src/i18n/locale.ts`, `src/i18n/translations.ts`
- `src/data/projects.ts`, `src/data/books.ts`
- `src/layouts/BaseLayout.astro`, `src/styles/tokens.css`, `src/styles/global.css`
- `src/pages/index.astro`, `src/pages/en/index.astro`, `src/pages/pt-br/index.astro`
- `src/components/SiteHeader.astro`, `src/components/CommandPalette.astro`, `src/components/AboutFlipCards.astro`, `src/components/PresencePage.astro`, `src/components/TechIcon.astro`, `src/components/UiIcon.astro`
- `public/images/avatar-{dark,light}.jpg`, `public/images/crisbraatz-logo-{dark,light}.svg`, `public/images/projects/*`, `public/images/books/*`, `public/images/about/*`
- `tests/unit/locale.test.ts`, `tests/e2e/presence.spec.ts`
