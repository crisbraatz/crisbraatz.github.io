# Idioms: Astro, TypeScript, and CSS

## Astro components

**Avoid:** shipping client-side framework bundles or unguarded `is:inline` scripts for static UI.

```astro
<div onclick="toggle()">Theme</div>
```

**Prefer:** semantic HTML rendered statically, with minimal progressive-enhancement scripts bound via `data-*` attributes and proper ARIA semantics.

```astro
<button type="button" data-theme-toggle aria-pressed="false">
  Switch theme
</button>
```

## TypeScript strictness and early returns

**Avoid:** deep nesting, `any`, or abbreviated variable names.

```ts
export function getLoc(l: any): string {
  if (l) {
    if (l.toLowerCase().startsWith('pt')) {
      return 'pt-BR';
    } else {
      return 'en';
    }
  }
  return 'en';
}
```

**Prefer:** explicit union types, full descriptive names, and early returns separated by blank lines.

```ts
export type SupportedLocale = 'en' | 'pt-BR';

export function resolveLocale(preferredLanguage: string | null | undefined): SupportedLocale {
  if (!preferredLanguage) {
    return 'en';
  }

  const normalizedLanguage = preferredLanguage.trim().toLowerCase();

  if (normalizedLanguage.startsWith('pt')) {
    return 'pt-BR';
  }

  return 'en';
}
```

## CSS Design Tokens

**Avoid:** hardcoded hex colors scattered across components or `!important` overrides.

```css
.title {
  color: #34d399 !important;
}
```

**Prefer:** semantic CSS Custom Properties defined in `src/styles/tokens.css` so dark and light themes stay consistent and WCAG AA compliant.

```css
.title {
  color: var(--color-accent);
}
```
