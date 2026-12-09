---
name: business-personal-site
description: Domain memory for crisbraatz.github.io: goal, audience, glossary, business rules, and core entities for Cristopher Braatz Cardoso's bilingual personal presence site.
---

# Business Domain: crisbraatz.github.io

## Goal

`crisbraatz.github.io` is Cristopher Braatz Cardoso's minimalist, high-craft personal web presence and open-source project showcase. It communicates who he is (professionally as a Senior Software Engineer, Engineering Team Lead, and Distributed Systems Architect, and personally through interactive interest cards), showcases his selected open-source projects, shares a chronological filterable reading shelf, and provides direct Hero contact links.

## Audience

- International and Brazilian engineering leaders, hiring managers, and technical recruiters evaluating senior/lead/architect craft.
- Software engineering peers and open-source users discovering his tools (`Tailor`, `Aspiready`, `MetaphonePtBr`, `Chronova`).

## Business Rules

1. **Not a LinkedIn mirror**: never include an employment timeline, company list, courses/certifications catalog, skill tag clouds, or resume PDF download links.
2. **No redundant contact section**: Email, GitHub, and LinkedIn live directly in the Hero (plus quick email copy in the `⌘K` command palette) — do not add a duplicate Contact menu item or bottom section.
3. **Privacy & NDA-safe**: never disclose family details, proprietary employer metrics, internal PSP names, acceptance rates, or country-level transaction tables.
4. **Bilingual from day one**: English (`en`, `/en/`) is the default locale and Brazilian Portuguese (`pt-BR`, `/pt-br/`) is the secondary locale. Both chosen language and Dark/Light color theme persist in `localStorage`.
5. **Root language detection & social metadata**: `/` detects saved preference or browser/OS language and redirects to `/en/` or `/pt-br/` with a minimalist branded loading state (centered logo + creative terminal loader, no text clutter). Every route (`/`, `/en/`, `/pt-br/`) must carry complete OpenGraph (`crisbraatz.png`), Twitter Card, canonical, `hreflang`, and favicon metadata.
6. **Interactive About cards**: personal interests (Basketball/Lakers/Kobe, Summer/Ocean/SUP/Dive, Dachshunds, German Cars VW → Audi → Porsche) use 3D flip cards with at most one card flipped open at a time.
7. **Chronological filterable Reading Shelf**: books are ordered by original first-publication year, grouped into four categories (`Code`, `Leadership`, `Discipline`, `Perspective`), displayed 4 per row on desktop with a live count badge and official bundled cover art.
8. **All Rights Reserved & zero third-party CDNs**: personal identity, brand, and copy are All Rights Reserved; fonts, portraits, brand logos, and book covers are bundled locally in the static build with zero third-party telemetry or runtime CDNs.

## Glossary

- **Presence Card**: a concise, identity-first personal homepage focusing on who the author is, what they build, what they read, and how to reach them directly.
- **Locale Route**: static pre-rendered route per supported language (`/en/` and `/pt-br/`).
- **Reading Shelf**: curated, chronological, category-filterable shelf of books that shaped the author's craftsmanship, leadership, discipline, and perspective.

## Main Entities

- **Author Identity**: name (`Cristopher Braatz Cardoso`), handle (`crisbraatz`), location (`Blumenau, Santa Catarina, Brazil`), theme-paired portrait, positioning, direct Hero links (`Email`, `GitHub`, `LinkedIn`), and 4 interactive personal flip cards.
- **Project**: open-source work with name, highlight, localized summary, URL, official brand mark, and inline SVG tech icons (`Tailor`, `Aspiready`, `MetaphonePtBr`, `Chronova`).
- **Reading Entry**: book title (localized), author, original first-publication year, category (`code | leadership | discipline | perspective`), and bundled official cover image.
