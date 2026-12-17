# 7. Keep the static catalogs in TypeScript

Accepted on 2026-12-17. This amends the content storage part of [ADR 5](0005-use-static-content-first-i18n-architecture.md).

Books and projects are typed arrays in `src/data/`. No page loads an Astro collection. Remove the empty collection configuration and keep the catalog tests for ordering, translations and local assets. Reconsider schema validation if data starts coming from external sources.
