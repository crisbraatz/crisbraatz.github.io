export type SupportedLocale = 'en' | 'pt-BR';

export const DEFAULT_LOCALE: SupportedLocale = 'en';

export const LOCALE_PATHS: Record<SupportedLocale, string> = {
  en: '/en/',
  'pt-BR': '/pt-br/',
};

export const SITE_METADATA: Record<SupportedLocale, { title: string; description: string }> = {
  en: {
    title: 'Cristopher Braatz Cardoso',
    description:
      'Software engineer, team lead, and distributed systems architect building resilient platforms and open-source tools.',
  },
  'pt-BR': {
    title: 'Cristopher Braatz Cardoso',
    description:
      'Engenheiro de software, team lead e arquiteto de sistemas distribuídos construindo plataformas resilientes e ferramentas open source.',
  },
};
