---
name: style-astro-typescript-css
description: Mandatory code style and readability rules for Astro, TypeScript, and CSS with every formatter and analyzer rule enforced as an error.
---

# Code Style: Astro, TypeScript, and CSS

## Core rules

- **Warnings are errors**: every TypeScript check (`astro check`), ESLint rule (`--max-warnings=0`), Stylelint rule (`--max-warnings=0`), and Prettier check must exit with zero warnings and zero errors.
- **Formatting**: Prettier with `prettier-plugin-astro` is the sole mechanical formatter (`formatter.md`). Never format manually against Prettier output.
- **Analyzers**: ESLint flat config (`eslint-plugin-astro`, `typescript-eslint` strict + stylistic, `eslint-plugin-jsx-a11y-x`), Stylelint (`stylelint-config-standard`), and `astro check` (`analyzers.md`).
- **Idioms**: follow the owner-derived avoid/prefer patterns in `idioms.md` and universal Tailor readability rules (blank line between logical blocks, short functions with early returns, full descriptive names, comments only for "why", zero dead or commented-out code).
- **Files & Naming**:
  - Astro components and layouts: `PascalCase.astro` (`Head.astro`, `BaseLayout.astro`).
  - Astro pages (routes): lowercase kebab-case (`index.astro`).
  - TypeScript modules: lowercase kebab-case (`language.ts`, `site-metadata.ts`).
  - CSS files: lowercase kebab-case (`tokens.css`, `global.css`).
  - One primary responsibility per file.

## References

Astro 7.5.2, TypeScript 6.0.3, ESLint 10.17.0, typescript-eslint 8.76.0, Prettier 3.10.3 and Stylelint 18.2.0. Accessed 2026-12-17.

- <https://docs.astro.build/en/guides/typescript/>
- <https://typescript-eslint.io/users/configs/>
- <https://eslint.org/docs/latest/>
- <https://prettier.io/docs/>
- <https://stylelint.io/user-guide/get-started/>
