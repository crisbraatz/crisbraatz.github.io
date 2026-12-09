import { describe, expect, it } from 'vitest';

import { BOOK_CATEGORIES, BOOKS } from '../../src/data/books';
import { PROJECTS } from '../../src/data/projects';
import {
  DEFAULT_LOCALE,
  getLocalePath,
  normalizeLocale,
  resolvePreferredLocale,
} from '../../src/i18n/locale';
import { TRANSLATIONS } from '../../src/i18n/translations';

describe('locale resolution', () => {
  it('normalizes supported English and Portuguese codes', () => {
    expect(normalizeLocale('pt')).toBe('pt-BR');
    expect(normalizeLocale('pt-BR')).toBe('pt-BR');
    expect(normalizeLocale('PT-PT')).toBe('pt-BR');
    expect(normalizeLocale('en')).toBe('en');
    expect(normalizeLocale('en-US')).toBe('en');
    expect(normalizeLocale('fr-FR')).toBeNull();
    expect(normalizeLocale('')).toBeNull();
    expect(normalizeLocale(null)).toBeNull();
  });

  it('prefers saved locale over browser language list', () => {
    expect(resolvePreferredLocale('en', ['pt-BR', 'pt'])).toBe('en');
    expect(resolvePreferredLocale('pt-BR', ['en-US'])).toBe('pt-BR');
  });

  it('falls back to browser languages and then default locale', () => {
    expect(resolvePreferredLocale(null, ['es-ES', 'pt-BR'])).toBe('pt-BR');
    expect(resolvePreferredLocale(undefined, ['de-DE', 'fr-FR'])).toBe(DEFAULT_LOCALE);
    expect(resolvePreferredLocale(null, [])).toBe('en');
  });

  it('maps locales to canonical static route paths', () => {
    expect(getLocalePath('en')).toBe('/en/');
    expect(getLocalePath('pt-BR')).toBe('/pt-br/');
  });
});

describe('content and asset integrity', () => {
  it('provides complete translations for English and Portuguese', () => {
    expect(Object.keys(TRANSLATIONS)).toEqual(['en', 'pt-BR']);
    expect(TRANSLATIONS.en.about.interests).toHaveLength(4);
    expect(TRANSLATIONS['pt-BR'].about.interests).toHaveLength(4);
  });

  it('ships all 4 open-source projects with tech icons and local brand marks', () => {
    expect(PROJECTS).toHaveLength(4);

    for (const project of PROJECTS) {
      expect(project.techIcons.length).toBeGreaterThan(0);
      expect(project.iconDark.startsWith('/images/projects/')).toBe(true);
      expect(project.iconLight.startsWith('/images/projects/')).toBe(true);
      expect(project.url.startsWith('https://')).toBe(true);
    }

    const byId = Object.fromEntries(PROJECTS.map((project) => [project.id, project]));
    expect(byId.tailor?.techIcons.map((t) => t.id)).toEqual([
      'workflow',
      'claude',
      'openai',
      'antigravity',
      'copilot',
    ]);
    expect(byId.aspiready?.techIcons.map((t) => t.id)).toContain('aspire');
    expect(byId.aspiready?.techIcons.map((t) => t.id)).not.toContain('dotnet');
    expect(byId.aspiready?.techIcons.map((t) => t.id)).toContain('valkey');
    expect(byId.aspiready?.techIcons.map((t) => t.id)).toContain('rustfs');
    expect(byId.aspiready?.techIcons.map((t) => t.id)).toContain('caddy');
    expect(byId.chronova?.techIcons.map((t) => t.id)).toEqual(['go', 'shell']);
  });

  it('ships all 12 books ordered chronologically by first publication year across all 4 categories', () => {
    expect(BOOKS).toHaveLength(12);

    let previousYear = -Infinity;

    for (const book of BOOKS) {
      expect(book.cover.startsWith('/images/books/')).toBe(true);
      expect(book.title.en.length).toBeGreaterThan(0);
      expect(book.title['pt-BR'].length).toBeGreaterThan(0);

      const sortableYear = book.firstPublishedYear ?? -1000;
      expect(sortableYear).toBeGreaterThanOrEqual(previousYear);
      previousYear = sortableYear;
    }

    for (const category of BOOK_CATEGORIES) {
      const inCategory = BOOKS.filter((book) => book.category === category);
      expect(inCategory.length).toBe(3);
    }
  });
});
