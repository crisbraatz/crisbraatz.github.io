# 3. Use Native CSS Design Tokens and Bundled SIL OFL Fonts

Status: Accepted · 2026-12-09

## Context

The Midnight Console & Emerald identity relies on deliberate dark/light WCAG AA color tokens, custom typographic rhythm (`JetBrains Mono` + `Plus Jakarta Sans`), and zero runtime dependencies on third-party CDNs.

## Decision

Use **native CSS** with semantic CSS Custom Properties in `src/styles/tokens.css`, Astro scoped `<style>` blocks, and locally bundled SIL OFL fonts via `@fontsource/jetbrains-mono` and `@fontsource/plus-jakarta-sans`, enforced by Stylelint (`--max-warnings=0`).

## Alternatives

- **Tailwind CSS v4:** accelerates utility-based prototyping, but adds framework dependency and verbose utility markup to a small authorial site with a bespoke token system.

## Consequences

- Minimal CSS payload with zero external font requests, zero layout flicker from CDN latency, and strict theme consistency across dark and light modes.
