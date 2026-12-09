import type { SupportedLocale } from '../i18n/locale';

export type TechIconId =
  | 'workflow'
  | 'claude'
  | 'openai'
  | 'copilot'
  | 'antigravity'
  | 'dotnet'
  | 'aspire'
  | 'csharp'
  | 'angular'
  | 'postgresql'
  | 'rabbitmq'
  | 'valkey'
  | 'rustfs'
  | 'caddy'
  | 'docker'
  | 'playwright'
  | 'nuget'
  | 'go'
  | 'shell';

export interface ProjectItem {
  readonly id: string;
  readonly name: string;
  readonly url: string;
  readonly iconDark: string;
  readonly iconLight: string;
  readonly featured: boolean;
  readonly highlight: Record<SupportedLocale, string>;
  readonly summary: Record<SupportedLocale, string>;
  readonly techIcons: readonly { readonly id: TechIconId; readonly label: string }[];
}

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'tailor',
    name: 'Tailor',
    url: 'https://crisbraatz.github.io/tailor/',
    iconDark: '/images/projects/tailor-dark.svg',
    iconLight: '/images/projects/tailor-light.svg',
    featured: true,
    highlight: {
      en: 'AI-agnostic multi-agent workflow',
      'pt-BR': 'Workflow multi-agente agnóstico de IA',
    },
    summary: {
      en: 'An open-source team of AI agents that interviews you, decides architecture with you, and ships maintainable software across Claude Code, ChatGPT, Antigravity CLI, and GitHub Copilot — with persistent memory and automated security gates.',
      'pt-BR':
        'Framework open source multi-agente compatível com Claude Code, ChatGPT, Antigravity CLI e GitHub Copilot que entrevista, decide arquitetura com você e constrói software com memória persistente e quality gates automatizados.',
    },
    techIcons: [
      { id: 'workflow', label: 'Multi-Agent' },
      { id: 'claude', label: 'Claude Code' },
      { id: 'openai', label: 'ChatGPT' },
      { id: 'antigravity', label: 'Antigravity CLI' },
      { id: 'copilot', label: 'GitHub Copilot' },
    ],
  },
  {
    id: 'aspiready',
    name: 'Aspiready',
    url: 'https://crisbraatz.github.io/aspiready/',
    iconDark: '/images/projects/aspiready-dark.svg',
    iconLight: '/images/projects/aspiready-light.svg',
    featured: true,
    highlight: {
      en: 'Multi-tenant product foundation',
      'pt-BR': 'Arquitetura multi-tenant',
    },
    summary: {
      en: 'Production-grade multi-tenant reference architecture combining ASP.NET Core (.NET 10), background workers, Angular, and .NET Aspire behind Caddy HTTPS — with PostgreSQL, RabbitMQ, Valkey, RustFS, Passkeys, Testcontainers, and Playwright E2E.',
      'pt-BR':
        'Template multi-tenant pronto para produção unindo ASP.NET Core (.NET 10), background workers, Angular e .NET Aspire atrás de Caddy HTTPS — com PostgreSQL, RabbitMQ, Valkey, RustFS, Passkeys, Testcontainers e Playwright E2E.',
    },
    techIcons: [
      { id: 'aspire', label: '.NET Aspire' },
      { id: 'angular', label: 'Angular' },
      { id: 'postgresql', label: 'PostgreSQL' },
      { id: 'rabbitmq', label: 'RabbitMQ' },
      { id: 'valkey', label: 'Valkey / Redis' },
      { id: 'rustfs', label: 'RustFS' },
      { id: 'caddy', label: 'Caddy' },
      { id: 'docker', label: 'Docker / Podman' },
      { id: 'playwright', label: 'Playwright' },
    ],
  },
  {
    id: 'metaphone-pt-br',
    name: 'MetaphonePtBr',
    url: 'https://www.nuget.org/packages/MetaphonePtBr/',
    iconDark: '/images/projects/metaphone-pt-br.svg',
    iconLight: '/images/projects/metaphone-pt-br.svg',
    featured: false,
    highlight: {
      en: '50K+ NuGet downloads',
      'pt-BR': '50K+ downloads no NuGet',
    },
    summary: {
      en: 'Stateless, deterministic Brazilian Portuguese phonetic matching library targeting .NET 10 and .NET Standard 2.0 for fuzzy name search, address lookup, and duplicate detection.',
      'pt-BR':
        'Biblioteca .NET stateless e determinística de codificação fonética para português brasileiro (.NET 10 e .NET Standard 2.0) para busca aproximada de nomes, endereços e detecção de duplicidades.',
    },
    techIcons: [
      { id: 'dotnet', label: '.NET' },
      { id: 'csharp', label: 'C#' },
      { id: 'nuget', label: 'NuGet' },
    ],
  },
  {
    id: 'chronova',
    name: 'Chronova',
    url: 'https://github.com/crisbraatz/chronova',
    iconDark: '/images/projects/chronova.svg',
    iconLight: '/images/projects/chronova.svg',
    featured: false,
    highlight: {
      en: 'Cross-platform CLI / TUI',
      'pt-BR': 'CLI / TUI multiplataforma',
    },
    summary: {
      en: 'Local interactive terminal tool that inventories scattered photo and video folders, detects formats from file content, removes byte-identical duplicates, and organizes collections chronologically by capture time.',
      'pt-BR':
        'Aplicação de terminal interativa que analisa localmente coleções de fotos e vídeos, identifica formatos pelo conteúdo, remove duplicatas por bytes e renomeia mídias em ordem cronológica de captura.',
    },
    techIcons: [
      { id: 'go', label: 'Go' },
      { id: 'shell', label: 'Terminal TUI' },
    ],
  },
];
