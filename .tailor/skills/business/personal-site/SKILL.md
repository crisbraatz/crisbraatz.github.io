---
name: business-personal-site
description: Domain memory for crisbraatz.github.io: goal, audience, glossary, business rules, and core entities for Cristopher Braatz Cardoso's bilingual personal presence site.
---

# Business Domain: crisbraatz.github.io

## Goal

`crisbraatz.github.io` is Cristopher Braatz Cardoso's minimalist, high-craft personal web presence and open-source project showcase. It communicates who he is (professionally as a Senior Software Engineer, Engineering Team Lead, and Distributed Systems Architect, and personally as a human builder and reader), showcases his selected open-source projects, shares a curated reading list, and provides direct contact links.

## Audience

- International and Brazilian engineering leaders, hiring managers, and technical recruiters evaluating senior/lead/architect craft.
- Software engineering peers and open-source users discovering his tools (`Tailor`, `Aspiready`, `MetaphonePtBr`, `Chronova`).

## Business Rules

1. **Not a LinkedIn mirror**: never include an employment timeline, company list, courses/certifications catalog, skill tag clouds, or resume PDF download links.
2. **NDA-safe**: never disclose proprietary employer metrics, internal PSP names, acceptance rates, or country-level transaction tables.
3. **Bilingual from day one**: English (`en`, `/en/`) is the default locale and Brazilian Portuguese (`pt-BR`, `/pt-br/`) is the secondary locale.
4. **Root language detection & social metadata**: `/` detects saved preference or browser/OS language and redirects to `/en/` or `/pt-br/` with a minimalist branded loading state (centered logo + creative terminal loader, no text clutter). Every route (`/`, `/en/`, `/pt-br/`) must carry complete OpenGraph (`crisbraatz.png`), Twitter Card, canonical, `hreflang`, and favicon metadata.
5. **All Rights Reserved**: personal identity, brand, and copy remain protected under All Rights Reserved even though the GitHub Pages repository is public.
6. **Zero third-party telemetry or runtime CDNs**: fonts (`JetBrains Mono`, `Plus Jakarta Sans`) and brand assets are self-hosted and bundled with the static site.

## Glossary

- **Presence Card**: a concise, identity-first personal homepage focusing on who the author is, what they build, what they read, and how to reach them.
- **Locale Route**: static pre-rendered route per supported language (`/en/` and `/pt-br/`).
- **Reading Shelf**: curated list of books that shaped the author's engineering, leadership, and personal perspective.

## Main Entities

- **Author Identity**: name (`Cristopher Braatz Cardoso`), handle (`crisbraatz`), location (`Blumenau, Santa Catarina, Brazil`), positioning, personal note, and direct contact links (`GitHub`, `LinkedIn`, `Email`).
- **Project**: open-source work with name, short localized summary, category/highlight, URL, and brand link (`Tailor`, `Aspiready`, `MetaphonePtBr`, `Chronova`).
- **Reading Entry**: book title, author, and concise localized takeaway/note.
