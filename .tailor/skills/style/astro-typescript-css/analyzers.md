# Analyzers Configuration

Every analyzer runs with **zero warnings allowed** (`warnings as errors`):

1. **TypeScript + Astro check**:
   - `tsconfig.json` extends `astro/tsconfigs/strictest`
   - Command: `npm run check` (`astro check`)
2. **ESLint (Flat Config — `eslint.config.mjs`)**:
   - `@eslint/js` recommended
   - `typescript-eslint` strict + stylistic
   - `eslint-plugin-astro` recommended + `jsx-a11y-strict`
   - Every rule set to `error` (never `warn`)
   - Command: `npm run lint` (`eslint . --max-warnings=0`)
3. **Stylelint (`.stylelintrc.json`)**:
   - `stylelint-config-standard`
   - Custom property naming enforced, zero unknown rules, zero duplicate properties
   - Command: `npm run lint:css` (`stylelint "src/**/*.css" --max-warnings=0`)
