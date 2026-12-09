import type { BookCategory } from '../data/books';
import type { SupportedLocale } from './locale';

export type InterestCardId = 'basketball' | 'ocean' | 'dogs' | 'cars';

export interface InterestCardCopy {
  readonly id: InterestCardId;
  readonly label: string;
  readonly badge: string;
  readonly detail: string;
}

export interface SiteDictionary {
  readonly skipToContent: string;
  readonly nav: {
    readonly primaryLabel: string;
    readonly about: string;
    readonly projects: string;
    readonly reading: string;
    readonly commandButton: string;
    readonly switchLanguageLabel: string;
    readonly switchLanguageShort: string;
    readonly toggleThemeLabel: string;
  };
  readonly hero: {
    readonly greeting: string;
    readonly headline: string;
    readonly lead: string;
    readonly portraitAlt: string;
    readonly location: string;
    readonly primaryCta: string;
  };
  readonly about: {
    readonly heading: string;
    readonly engineeringParagraph: string;
    readonly interestsHeading: string;
    readonly flipHint: string;
    readonly flipBackHint: string;
    readonly interests: readonly InterestCardCopy[];
  };
  readonly projects: {
    readonly heading: string;
    readonly intro: string;
    readonly visitLabel: string;
    readonly stackLabel: string;
  };
  readonly reading: {
    readonly heading: string;
    readonly intro: string;
    readonly filterLabel: string;
    readonly allCategory: string;
    readonly categories: Record<BookCategory, string>;
    readonly countSingular: string;
    readonly countPlural: string;
  };
  readonly footer: {
    readonly copyright: string;
  };
  readonly commandPalette: {
    readonly dialogLabel: string;
    readonly placeholder: string;
    readonly emptyState: string;
    readonly closeLabel: string;
    readonly sectionsGroup: string;
    readonly projectsGroup: string;
    readonly actionsGroup: string;
    readonly toggleThemeAction: string;
    readonly switchLanguageAction: string;
    readonly copyEmailAction: string;
    readonly emailCopiedFeedback: string;
    readonly hintNavigate: string;
    readonly hintSelect: string;
    readonly hintClose: string;
  };
  readonly redirect: {
    readonly loadingLabel: string;
    readonly noscriptPrompt: string;
  };
}

export const TRANSLATIONS: Record<SupportedLocale, SiteDictionary> = {
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      primaryLabel: 'Primary navigation',
      about: 'About',
      projects: 'Projects',
      reading: 'Reading',
      commandButton: 'Quick menu',
      switchLanguageLabel: 'Switch language to Portuguese (Brazil)',
      switchLanguageShort: 'PT-BR',
      toggleThemeLabel: 'Toggle color theme',
    },
    hero: {
      greeting: 'Cristopher Braatz Cardoso',
      headline: 'Designing distributed systems, leading engineers, and shipping open-source tools.',
      lead: 'Senior Software Engineer, Team Lead, and hands-on Systems Architect based in Blumenau, Brazil — collaborating daily with international teams on resilient, high-throughput platforms and practical AI-native workflows.',
      portraitAlt: 'Portrait of Cristopher Braatz Cardoso',
      location: 'Blumenau, Santa Catarina, Brazil · UTC-3',
      primaryCta: 'Say hello',
    },
    about: {
      heading: 'About',
      engineeringParagraph:
        'I care deeply about calm architecture, strong engineering teams, and software that holds up under real-world pressure. Over the years I have worked from legacy modernization and enterprise access control to nationwide logistics and multi-country payment gateways — always staying close to the code while helping teams grow.',
      interestsHeading: 'Beyond the terminal — click a card to flip',
      flipHint: 'Flip',
      flipBackHint: 'Back',
      interests: [
        {
          id: 'basketball',
          label: 'Basketball & NBA',
          badge: 'Lakers · #8 / #24',
          detail:
            'Lifelong basketball and NBA fan, loyal to the Los Angeles Lakers, with Kobe Bryant as my all-time favorite player and biggest inspiration for discipline and craft.',
        },
        {
          id: 'ocean',
          label: 'Summer & Ocean',
          badge: 'Beach · SUP · Dive',
          detail:
            'Happiest in the summer by the ocean — swimming in open water, paddling out on a stand-up paddleboard, and diving whenever the visibility is clear.',
        },
        {
          id: 'dogs',
          label: 'Dachshunds',
          badge: 'Best companion',
          detail:
            'Huge dog lover with an unconditional soft spot for Dachshunds — small legs, giant personality, and the best company away from the keyboard.',
        },
        {
          id: 'cars',
          label: 'German Cars',
          badge: 'VW → Audi → Porsche',
          detail:
            'Enthusiast of German automotive engineering: my journey started with a Volkswagen, continues today with an Audi, and has a Porsche as the next milestone.',
        },
      ],
    },
    projects: {
      heading: 'Selected projects',
      intro:
        'Independent open-source tools, libraries, and reference architectures built to solve concrete engineering problems.',
      visitLabel: 'Open project',
      stackLabel: 'Technologies used',
    },
    reading: {
      heading: 'Reading shelf',
      intro:
        'Books that shaped how I think about software craftsmanship, leadership, discipline, and perspective — ordered by first publication year.',
      filterLabel: 'Filter books by category',
      allCategory: 'All',
      categories: {
        code: 'Code',
        leadership: 'Leadership',
        discipline: 'Discipline',
        perspective: 'Perspective',
      },
      countSingular: 'book',
      countPlural: 'books',
    },
    footer: {
      copyright: 'All rights reserved.',
    },
    commandPalette: {
      dialogLabel: 'Quick navigation command palette',
      placeholder: 'Jump to section, project, or action…',
      emptyState: 'No matching command.',
      closeLabel: 'Close command palette',
      sectionsGroup: 'Navigate',
      projectsGroup: 'Projects',
      actionsGroup: 'Actions',
      toggleThemeAction: 'Switch Dark / Light theme',
      switchLanguageAction: 'Switch language to Português (BR)',
      copyEmailAction: 'Copy email (crisbraatz@icloud.com)',
      emailCopiedFeedback: 'Email copied',
      hintNavigate: 'navigate',
      hintSelect: 'select',
      hintClose: 'close',
    },
    redirect: {
      loadingLabel: 'Detecting language and redirecting',
      noscriptPrompt: 'Choose your language',
    },
  },
  'pt-BR': {
    skipToContent: 'Ir para o conteúdo principal',
    nav: {
      primaryLabel: 'Navegação principal',
      about: 'Sobre',
      projects: 'Projetos',
      reading: 'Leituras',
      commandButton: 'Atalhos',
      switchLanguageLabel: 'Mudar idioma para Inglês',
      switchLanguageShort: 'EN',
      toggleThemeLabel: 'Alternar tema claro ou escuro',
    },
    hero: {
      greeting: 'Cristopher Braatz Cardoso',
      headline:
        'Projetando sistemas distribuídos, liderando times e construindo ferramentas open source.',
      lead: 'Engenheiro de Software Sênior, Team Lead e Arquiteto hands-on baseado em Blumenau (SC) — atuando diariamente com times internacionais em plataformas resilientes de alta escala e workflows práticos com IA.',
      portraitAlt: 'Retrato de Cristopher Braatz Cardoso',
      location: 'Blumenau, Santa Catarina, Brasil · UTC-3',
      primaryCta: 'Entrar em contato',
    },
    about: {
      heading: 'Sobre mim',
      engineeringParagraph:
        'Valorizo arquitetura limpa, times fortes e software que aguenta pressão real em produção. Ao longo da carreira passei por modernização de plataformas legadas, controle de acesso corporativo, logística nacional e gateways de pagamento multipaís — sempre perto do código enquanto ajudo engenheiros a evoluir.',
      interestsHeading: 'Fora do terminal — clique nos cards para virar',
      flipHint: 'Virar',
      flipBackHint: 'Voltar',
      interests: [
        {
          id: 'basketball',
          label: 'Basquete & NBA',
          badge: 'Lakers · #8 / #24',
          detail:
            'Fã de basquete e da NBA, torcedor do Los Angeles Lakers e admirador do Kobe Bryant como meu jogador favorito e referência em disciplina e dedicação.',
        },
        {
          id: 'ocean',
          label: 'Verão & Mar',
          badge: 'Praia · SUP · Mergulho',
          detail:
            'Meu lugar favorito é o verão na praia — nadando no mar, remando de stand-up paddle e mergulhando sempre que o tempo colabora.',
        },
        {
          id: 'dogs',
          label: 'Salsichinhas',
          badge: 'Dachshund',
          detail:
            'Apaixonado por cachorros, especialmente pela raça salsicha (Dachshund) — pernas curtas, personalidade gigante e a melhor companhia longe do teclado.',
        },
        {
          id: 'cars',
          label: 'Carros Alemães',
          badge: 'VW → Audi → Porsche',
          detail:
            'Entusiasta da engenharia automotiva alemã: minha história começou com Volkswagen, segue hoje com um Audi e tem um Porsche como próximo objetivo.',
        },
      ],
    },
    projects: {
      heading: 'Projetos selecionados',
      intro:
        'Ferramentas open source, bibliotecas e arquiteturas de referência construídas para resolver problemas reais de engenharia.',
      visitLabel: 'Abrir projeto',
      stackLabel: 'Tecnologias utilizadas',
    },
    reading: {
      heading: 'Estante de leituras',
      intro:
        'Livros que moldaram meu jeito de pensar sobre código, liderança, disciplina e perspectiva — ordenados pelo ano da primeira publicação.',
      filterLabel: 'Filtrar livros por categoria',
      allCategory: 'Todos',
      categories: {
        code: 'Código',
        leadership: 'Liderança',
        discipline: 'Disciplina',
        perspective: 'Perspectiva',
      },
      countSingular: 'livro',
      countPlural: 'livros',
    },
    footer: {
      copyright: 'Todos os direitos reservados.',
    },
    commandPalette: {
      dialogLabel: 'Paleta de navegação rápida',
      placeholder: 'Ir para seção, projeto ou ação…',
      emptyState: 'Nenhum comando encontrado.',
      closeLabel: 'Fechar paleta de comandos',
      sectionsGroup: 'Navegar',
      projectsGroup: 'Projetos',
      actionsGroup: 'Ações',
      toggleThemeAction: 'Alternar tema Dark / Light',
      switchLanguageAction: 'Mudar idioma para English',
      copyEmailAction: 'Copiar e-mail (crisbraatz@icloud.com)',
      emailCopiedFeedback: 'E-mail copiado',
      hintNavigate: 'navegar',
      hintSelect: 'selecionar',
      hintClose: 'fechar',
    },
    redirect: {
      loadingLabel: 'Detectando idioma e redirecionando',
      noscriptPrompt: 'Escolha seu idioma',
    },
  },
};
