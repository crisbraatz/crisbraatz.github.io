export type SupportedLocale = 'en' | 'pt-BR';

export type ThemePreference = 'dark' | 'light';

export const DEFAULT_LOCALE: SupportedLocale = 'en';

export const LOCALE_STORAGE_KEY = 'crisbraatz-locale';

export const THEME_STORAGE_KEY = 'crisbraatz-theme';

export const LOCALE_PATHS: Record<SupportedLocale, string> = {
  en: '/en/',
  'pt-BR': '/pt-br/',
};

export const SITE_METADATA: Record<SupportedLocale, { title: string; description: string }> = {
  en: {
    title: 'Cristopher Braatz Cardoso',
    description:
      'Software engineer, team lead, and distributed systems architect building resilient platforms and open-source developer tools.',
  },
  'pt-BR': {
    title: 'Cristopher Braatz Cardoso',
    description:
      'Engenheiro de software, team lead e arquiteto de sistemas distribuídos construindo plataformas resilientes e ferramentas open source.',
  },
};

export function normalizeLocale(input: string | null | undefined): SupportedLocale | null {
  if (!input) {
    return null;
  }

  const normalized = input.trim().toLowerCase();

  if (normalized === 'pt' || normalized.startsWith('pt-')) {
    return 'pt-BR';
  }

  if (normalized === 'en' || normalized.startsWith('en-')) {
    return 'en';
  }

  return null;
}

export function resolvePreferredLocale(
  savedLocale: string | null | undefined,
  browserLanguages: readonly string[],
): SupportedLocale {
  const fromStorage = normalizeLocale(savedLocale);

  if (fromStorage) {
    return fromStorage;
  }

  for (const candidate of browserLanguages) {
    const matched = normalizeLocale(candidate);

    if (matched) {
      return matched;
    }
  }

  return DEFAULT_LOCALE;
}

export function getLocalePath(locale: SupportedLocale): string {
  return LOCALE_PATHS[locale];
}
