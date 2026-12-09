# 6. Deploy Static Site to GitHub Pages via GitHub Actions

Status: Accepted · 2026-12-09

## Context

The repository `crisbraatz/crisbraatz.github.io` is a GitHub user pages repository serving a 100% static read-only website with `local` and `production` environments.

## Decision

Publish the compiled `dist/` directory to **GitHub Pages** using GitHub Actions (`.github/workflows/deploy.yml` with `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages`), documented in `docs/deploy.md`.

## Alternatives

- **Cloudflare Pages / Netlify:** offer PR preview deployments, but require connecting an external hosting account outside GitHub.

## Consequences

- Zero hosting cost, automatic HTTPS on `https://crisbraatz.github.io`, no external API tokens or secrets required (native GitHub OIDC), and simple rollback via `git revert` on `main`.
