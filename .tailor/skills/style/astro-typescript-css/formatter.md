# Formatter Configuration

Tool: **Prettier** + **`prettier-plugin-astro`**

- Config file: `.prettierrc.json`
- Ignore file: `.prettierignore` (`dist/`, `.astro/`, `node_modules/`, `.tailor/session/`, `playwright-report/`, `test-results/`)
- Rules:
  - `semi: true`
  - `singleQuote: true`
  - `trailingComma: "all"`
  - `printWidth: 100`
  - `tabWidth: 2`
  - `plugins: ["prettier-plugin-astro"]`
  - `overrides`: `[{ "files": "*.astro", "options": { "parser": "astro" } }]`
- Verification command (CI & local gate): `npm run format:check` (`prettier --check .`)
