# Design Memory: crisbraatz.github.io

## 1. References

- **Zeno Rocha (`https://zenorocha.com`)** — dark editorial presence, calm founder/engineering-leader authority, and subtle command/navigation polish.
- **Sarah Drasner (`https://sarah.dev`)** — creative visual personality and executive engineering presence that never reads like a plain Markdown file.
- **Maggie Appleton (`https://maggieappleton.com`)** — warm human storytelling, magazine-grade typographic hierarchy, and personal editorial flow (including reading notes).
- **Sam Rose (`https://samwho.dev`)** — systems/distributed-systems engineer who escapes plain-text monotony through deliberate color, structure, and visual clarity.

_Note from user:_ admired the layout craft, flow, and personality across these references rather than copying any individual palette; wants a personal human-and-engineering flow (Who I am, Projects, Reading List, Contact) with a cohesive code/terminal brand identity.

## 2. Brand

- **Name & Handle:** Cristopher Braatz Cardoso (`crisbraatz`)
- **Logo & Icon (`brand/`):**
  - `brand/icon.svg` — canonical dark terminal frame with emerald border, prompt chevron `>`, and solid block cursor `█` (legible from 16 px to 1024 px)
  - `brand/crisbraatz-icon-light.{svg,png}` & `brand/crisbraatz-icon-dark.{svg,png}`
  - `brand/crisbraatz-logo-light.{svg,png}` & `brand/crisbraatz-logo-dark.{svg,png}` — `[>█]` emblem paired with hand-crafted geometric vector wordmark `crisbraatz`
  - `brand/crisbraatz.png` — 1200×630 OpenGraph social preview card
- **Direction:** **Midnight Console & Emerald** (dark-first console slate with emerald signal accent and crisp cool-light counterpart).

## 3. Tokens

### Colors (WCAG AA verified contrast)

| Token                     | Dark (default) | Light     | Role                                                         |
| ------------------------- | -------------- | --------- | ------------------------------------------------------------ |
| `--color-bg`              | `#0B1020`      | `#F5F7FB` | Page canvas                                                  |
| `--color-surface`         | `#131B33`      | `#E8EDF5` | Elevated panels & subtle containers                          |
| `--color-border`          | `#243154`      | `#CBD5E1` | Structural dividers and outlines                             |
| `--color-text`            | `#EDF2FF`      | `#0B1020` | Primary prose and headings                                   |
| `--color-text-muted`      | `#9BA8C7`      | `#475569` | Secondary metadata and descriptions                          |
| `--color-accent`          | `#34D399`      | `#059669` | Primary signal (emerald prompt/cursor, links, active states) |
| `--color-accent-contrast` | `#0B1020`      | `#FFFFFF` | Foreground on accent fills                                   |
| `--color-secondary`       | `#A78BFA`      | `#5B21B6` | Quiet secondary syntax accent                                |

### Typography (SIL OFL, bundled locally via `@fontsource`)

- `--font-sans`: `'Plus Jakarta Sans', system-ui, -apple-system, sans-serif` — headings, prose, and navigation.
- `--font-mono`: `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace` — terminal prompt motif, technical metadata, shortcuts, and loader accent.
- **Type scale:**
  - `--text-display`: `clamp(2.25rem, 4.5vw, 3.25rem)` (line-height `1.1`, tracking `-0.03em`)
  - `--text-h2`: `clamp(1.375rem, 2.2vw, 1.75rem)` (line-height `1.25`, tracking `-0.02em`)
  - `--text-h3`: `1.125rem` (line-height `1.35`)
  - `--text-body`: `1.0625rem` (line-height `1.65`, measure `<= 68ch`)
  - `--text-sm`: `0.875rem` (line-height `1.5`)

### Spacing, Radii, Shadows & Motion

- **Spacing scale:** `0.25rem`, `0.5rem`, `0.75rem`, `1rem`, `1.5rem`, `2rem`, `3rem`, `4.5rem`, `6rem`.
- **Radii:** `--radius-sm: 6px`, `--radius-md: 12px`, `--radius-lg: 18px`, `--radius-pill: 999px`.
- **Shadows:** flat structural borders by default; subtle elevation only for overlays (`0 16px 40px rgb(3 7 18 / 0.45)` in dark, `0 12px 32px rgb(11 16 32 / 0.12)` in light).
- **Motion:** `--duration-fast: 140ms`, `--duration-base: 240ms`, `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`. Always respect `prefers-reduced-motion: reduce`.

## 4. Layout Principles

- Left-aligned editorial hierarchy inside a centered container (`max-width: 960px`, prose constrained to `<= 68ch`) with generous vertical rhythm.
- Dark mode (`#0B1020`) as the default atmospheric surface, honoring saved user choice or OS `prefers-color-scheme` with a clean light counterpart (`#F5F7FB`).
- Root `/` renders an uncluttered, full-viewport centered loading redirect shell (only the `crisbraatz` logo and terminal loader — no body copy) while carrying full SEO/OpenGraph/favicon `<head>` metadata and an accessible `<noscript>` fallback.
- Main localized routes (`/en/` and `/pt-br/`) follow a clear four-part cadence: **Identity**, **Selected Projects**, **Reading Shelf**, and **Contact**.

```text
Root (/) — Language Redirect Shell
+--------------------------------------------------+
|                                                  |
|                [>█] crisbraatz                   |
|                     _  _  _                      |
|                                                  |
|       (noscript: English | Português links)      |
+--------------------------------------------------+

Localized Home (/en/ and /pt-br/) — Planned Target Flow
+--------------------------------------------------+
| [>█] crisbraatz       About Projects Reading EN  |
+--------------------------------------------------+
|                                                  |
|  Who I am (concise engineering + personal bio)   |
|  [Contact links: Email, GitHub, LinkedIn]        |
|                                                  |
|  Projects                                        |
|  +--------------------------------------------+  |
|  | Tailor · Aspiready · MetaphonePtBr · ...   |  |
|  +--------------------------------------------+  |
|                                                  |
|  Reading shelf                                   |
|  +---------------+ +---------------+ +--------+  |
|  | Book + note   | | Book + note   | | ...    |  |
|  +---------------+ +---------------+ +--------+  |
|                                                  |
|  Footer / Direct contact                         |
+--------------------------------------------------+
```

## 5. Signature

The **`[>█]` terminal prompt and solid block cursor motif** — carried cohesively from the brand icon into the minimalist `/` redirect loader and subtle cursor/focus cues — while everything around it remains calm, legible, and distraction-free.

## 6. Avoid

- Mirroring LinkedIn (no employment timeline, no company catalog, no certifications/courses list, no skill tag cloud, no resume PDF link).
- Plain "Notepad / raw Markdown" aesthetics devoid of intentional color, surfaces, or visual identity.
- Generic AI defaults: warm cream + terracotta palettes, pure `#0B0B0B` black with neon acid-green, tracked-out ALL-CAPS eyebrows (`01 / SECTION`), decorative `→` on every link, or identical rounded SaaS drop-shadow cards.
- Third-party runtime font CDNs or analytics/telemetry scripts.
