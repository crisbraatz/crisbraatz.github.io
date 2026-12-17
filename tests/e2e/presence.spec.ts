import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

import { LOCALE_STORAGE_KEY, THEME_STORAGE_KEY } from '../../src/i18n/locale';

test.describe('root language redirect and metadata', () => {
  test('serves complete OpenGraph and favicon metadata on / before redirecting', async ({
    request,
  }) => {
    const response = await request.get('/');

    expect(response.status()).toBe(200);
    const html = await response.text();

    expect(html).toContain(
      'property="og:image" content="https://crisbraatz.github.io/crisbraatz.png"',
    );
    expect(html).toContain('rel="icon" type="image/svg+xml" href="/favicon.svg"');
    expect(html).toContain('hreflang="en" href="https://crisbraatz.github.io/en/"');
    expect(html).toContain('hreflang="pt-BR" href="https://crisbraatz.github.io/pt-br/"');
  });

  test('redirects Portuguese browser locale to /pt-br/', async ({ browser }) => {
    const context = await browser.newContext({ locale: 'pt-BR' });
    const page = await context.newPage();

    await page.goto('/');
    await page.waitForURL('**/pt-br/');

    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await context.close();
  });

  test('redirects English browser locale to /en/ and respects saved preference', async ({
    browser,
  }) => {
    const context = await browser.newContext({ locale: 'en-US' });
    const page = await context.newPage();

    await page.goto('/');
    await page.waitForURL('**/en/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page.evaluate((key) => {
      window.localStorage.setItem(key, 'pt-BR');
    }, LOCALE_STORAGE_KEY);

    await page.goto('/');
    await page.waitForURL('**/pt-br/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await context.close();
  });
});

test.describe('localized presence pages', () => {
  const routes = [
    { path: '/en/', allBadge: '12 books', filteredBadge: '3 books' },
    { path: '/pt-br/', allBadge: '12 livros', filteredBadge: '3 livros' },
  ] as const;

  for (const route of routes) {
    test(`${route.path} renders flip cards, 4 projects, 12 filterable books, no redundant contact section, and passes WCAG 2.2 AA in dark and light modes`, async ({
      page,
    }) => {
      await page.goto(route.path);

      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        'content',
        'https://crisbraatz.github.io/crisbraatz.png',
      );
      await expect(page.locator('#contact')).toHaveCount(0);
      await expect(page.locator('.primary-nav a')).toHaveCount(3);
      await expect(page.locator('[data-flip-card]')).toHaveCount(4);
      await expect(page.locator('.project-card')).toHaveCount(4);
      await expect(page.locator('.book-card')).toHaveCount(12);
      await expect(page.locator('[data-reading-count]')).toHaveText(route.allBadge);

      // Interactive flip cards (only one card flipped at a time)
      const basketballCard = page.locator('[data-flip-card="basketball"]');
      const carsCard = page.locator('[data-flip-card="cars"]');
      await expect(basketballCard).toHaveAttribute('aria-pressed', 'false');
      await basketballCard.click();
      await expect(basketballCard).toHaveAttribute('aria-pressed', 'true');
      await carsCard.click();
      await expect(carsCard).toHaveAttribute('aria-pressed', 'true');
      await expect(basketballCard).toHaveAttribute('aria-pressed', 'false');
      await carsCard.click();
      await expect(carsCard).toHaveAttribute('aria-pressed', 'false');

      const columns = await page
        .locator('.books-grid')
        .evaluate((grid) => getComputedStyle(grid).gridTemplateColumns.split(' ').length);
      expect(columns).toBe(4);
      for (const category of ['code', 'leadership', 'discipline', 'perspective']) {
        await page.locator(`[data-book-filter="${category}"]`).click();
        await expect(page.locator('[data-book-card]:visible')).toHaveCount(3);
        await expect(page.locator(`[data-book-category="${category}"]:visible`)).toHaveCount(3);
        await expect(page.locator('[data-reading-count]')).toHaveText(route.filteredBadge);
      }

      await page.locator('[data-book-filter="all"]').click();
      await expect(page.locator('[data-book-card]:visible')).toHaveCount(12);
      await expect(page.locator('[data-reading-count]')).toHaveText(route.allBadge);

      // Dark mode WCAG 2.2 AA check
      await page.evaluate((key) => {
        window.localStorage.setItem(key, 'dark');
      }, THEME_STORAGE_KEY);
      await page.reload();
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

      const darkAudit = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      expect(darkAudit.violations).toEqual([]);

      // Light mode toggle persistence across reload & WCAG 2.2 AA check
      await page.locator('[data-theme-toggle]').click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

      const storedTheme = await page.evaluate(
        (key) => window.localStorage.getItem(key),
        THEME_STORAGE_KEY,
      );
      expect(storedTheme).toBe('light');

      await page.reload();
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

      const lightAudit = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      expect(lightAudit.violations).toEqual([]);
    });
  }

  test('persists language switch in localStorage and supports Cmd+K command palette', async ({
    page,
  }) => {
    await page.goto('/en/');

    await page.keyboard.press('Control+k');
    const dialog = page.locator('#command-palette');
    await expect(dialog).toBeVisible();

    await page.locator('[data-palette-input]').fill('Tailor');
    await expect(dialog.locator('[data-palette-item]:visible')).toHaveCount(1);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    await page.locator('[data-locale-switch]').click();
    await page.waitForURL('**/pt-br/');

    const storedLocale = await page.evaluate(
      (key) => window.localStorage.getItem(key),
      LOCALE_STORAGE_KEY,
    );
    expect(storedLocale).toBe('pt-BR');
  });
});
