---
name: style-astro-typescript-css
description: Mandatory code style and readability rules for Astro, TypeScript, and CSS with every formatter and analyzer rule enforced as an error.
---

# Code Style: Astro, TypeScript, and CSS

## Core rules

- **Warnings are errors**: every TypeScript check (`astro check`), ESLint rule (`--max-warnings=0`), Stylelint rule (`--max-warnings=0`), and Prettier check must exit with zero warnings and zero errors.
- **Formatting**: Prettier with `prettier-plugin-astro` is the sole mechanical formatter (`formatter.md`). Never format manually against Prettier output.
- **Analyzers**: ESLint flat config (`eslint-plugin-astro`, `typescript-eslint` strictTypeChecked, `eslint-plugin-jsx-a11y`), Stylelint (`stylelint-config-standard`), and `astro check` (`analyzers.md`).
- **Idioms**: follow the owner-derived avoid/prefer patterns in `idioms.md` and universal Tailor readability rules (blank line between logical blocks, short functions with early returns, full descriptive names, comments only for "why", zero dead or commented-out code).
- **Files & Naming**:
  - Astro components and layouts: `PascalCase.astro` (`Head.astro`, `BaseLayout.astro`).
  - Astro pages (routes): lowercase kebab-case (`index.astro`).
  - TypeScript modules: lowercase kebab-case (`language.ts`, `site-metadata.ts`).
  - CSS files: lowercase kebab-case (`tokens.css`, `global.css`).
  - One primary responsibility per file.
