# 2. Use Node.js 26 Active LTS and npm

Status: Accepted · 2026-12-09

## Context

The project requires a stable, long-term supported JavaScript runtime and deterministic package installation for local development and GitHub Actions CI/deploy workflows.

## Decision

Pin **Node.js `26.14.0` (Active LTS "Lithium")** in `.nvmrc` and use **`npm`** with exact pinned dependency versions and a committed `package-lock.json`.

## Alternatives

- **pnpm:** faster installs and strict `node_modules` isolation, but introduces an additional package manager dependency outside native Node tooling.

## Consequences

- Zero extra package manager setup locally or in GitHub Actions (`actions/setup-node` with `node-version-file: .nvmrc` and `cache: npm`).
- `package-lock.json` enables reliable `npm ci` builds and OSV-Scanner vulnerability scanning.
