import type { SupportedLocale } from '../i18n/locale';

export type BookCategory = 'code' | 'leadership' | 'discipline' | 'perspective';

export const BOOK_CATEGORIES: readonly BookCategory[] = [
  'code',
  'leadership',
  'discipline',
  'perspective',
];

export interface BookItem {
  readonly id: string;
  readonly cover: string;
  readonly category: BookCategory;
  readonly firstPublishedYear: number | null;
  readonly yearLabel: Record<SupportedLocale, string>;
  readonly author: string | Record<SupportedLocale, string>;
  readonly title: Record<SupportedLocale, string>;
}

/**
 * Curated reading list ordered chronologically by original first-publication year.
 */
export const BOOKS: readonly BookItem[] = [
  {
    id: 'holy-bible',
    cover: '/images/books/holy-bible.jpg',
    category: 'perspective',
    firstPublishedYear: null,
    yearLabel: {
      en: 'Antiquity',
      'pt-BR': 'Antiguidade',
    },
    author: {
      en: 'Sacred Scripture',
      'pt-BR': 'Escrituras Sagradas',
    },
    title: {
      en: 'The Holy Bible',
      'pt-BR': 'A Bíblia Sagrada',
    },
  },
  {
    id: 'how-to-win-friends',
    cover: '/images/books/how-to-win-friends.jpg',
    category: 'leadership',
    firstPublishedYear: 1936,
    yearLabel: {
      en: '1936',
      'pt-BR': '1936',
    },
    author: 'Dale Carnegie',
    title: {
      en: 'How to Win Friends and Influence People',
      'pt-BR': 'Como Fazer Amigos e Influenciar Pessoas',
    },
  },
  {
    id: '1984',
    cover: '/images/books/1984.jpg',
    category: 'perspective',
    firstPublishedYear: 1949,
    yearLabel: {
      en: '1949',
      'pt-BR': '1949',
    },
    author: 'George Orwell',
    title: {
      en: '1984',
      'pt-BR': '1984',
    },
  },
  {
    id: 'the-power-of-now',
    cover: '/images/books/the-power-of-now.jpg',
    category: 'perspective',
    firstPublishedYear: 1997,
    yearLabel: {
      en: '1997',
      'pt-BR': '1997',
    },
    author: 'Eckhart Tolle',
    title: {
      en: 'The Power of Now',
      'pt-BR': 'O Poder do Agora',
    },
  },
  {
    id: 'secrets-of-the-millionaire-mind',
    cover: '/images/books/secrets-of-the-millionaire-mind.jpg',
    category: 'discipline',
    firstPublishedYear: 2005,
    yearLabel: {
      en: '2005',
      'pt-BR': '2005',
    },
    author: 'T. Harv Eker',
    title: {
      en: 'Secrets of the Millionaire Mind',
      'pt-BR': 'Os Segredos da Mente Milionária',
    },
  },
  {
    id: 'clean-code',
    cover: '/images/books/clean-code.jpg',
    category: 'code',
    firstPublishedYear: 2008,
    yearLabel: {
      en: '2008',
      'pt-BR': '2008',
    },
    author: 'Robert C. Martin',
    title: {
      en: 'Clean Code',
      'pt-BR': 'Código Limpo',
    },
  },
  {
    id: 'the-clean-coder',
    cover: '/images/books/the-clean-coder.jpg',
    category: 'code',
    firstPublishedYear: 2011,
    yearLabel: {
      en: '2011',
      'pt-BR': '2011',
    },
    author: 'Robert C. Martin',
    title: {
      en: 'The Clean Coder',
      'pt-BR': 'O Codificador Limpo',
    },
  },
  {
    id: 'steve-jobs',
    cover: '/images/books/steve-jobs.jpg',
    category: 'leadership',
    firstPublishedYear: 2011,
    yearLabel: {
      en: '2011',
      'pt-BR': '2011',
    },
    author: 'Walter Isaacson',
    title: {
      en: 'Steve Jobs',
      'pt-BR': 'Steve Jobs',
    },
  },
  {
    id: 'eleven-rings',
    cover: '/images/books/eleven-rings.jpg',
    category: 'leadership',
    firstPublishedYear: 2013,
    yearLabel: {
      en: '2013',
      'pt-BR': '2013',
    },
    author: 'Phil Jackson',
    title: {
      en: 'Eleven Rings',
      'pt-BR': 'Onze Anéis',
    },
  },
  {
    id: 'ansiedade',
    cover: '/images/books/ansiedade.jpg',
    category: 'discipline',
    firstPublishedYear: 2013,
    yearLabel: {
      en: '2013',
      'pt-BR': '2013',
    },
    author: 'Augusto Cury',
    title: {
      en: 'Anxiety: How to Face the Evil of the Century',
      'pt-BR': 'Ansiedade: Como Enfrentar o Mal do Século',
    },
  },
  {
    id: 'clean-architecture',
    cover: '/images/books/clean-architecture.jpg',
    category: 'code',
    firstPublishedYear: 2017,
    yearLabel: {
      en: '2017',
      'pt-BR': '2017',
    },
    author: 'Robert C. Martin',
    title: {
      en: 'Clean Architecture',
      'pt-BR': 'Arquitetura Limpa',
    },
  },
  {
    id: 'mamba-mentality',
    cover: '/images/books/mamba-mentality.jpg',
    category: 'discipline',
    firstPublishedYear: 2018,
    yearLabel: {
      en: '2018',
      'pt-BR': '2018',
    },
    author: 'Kobe Bryant',
    title: {
      en: 'The Mamba Mentality',
      'pt-BR': 'Mamba Mentality',
    },
  },
];
