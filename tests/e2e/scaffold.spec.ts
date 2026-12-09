import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const SCAFFOLD_ROUTES = ['/', '/en/', '/pt-br/'] as const;

for (const route of SCAFFOLD_ROUTES) {
  test(`scaffold route ${route} serves metadata and passes WCAG 2.2 AA`, async ({ page }) => {
    const response = await page.goto(route);

    expect(response?.status()).toBe(200);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      'https://crisbraatz.github.io/crisbraatz.png',
    );
    await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveAttribute(
      'href',
      '/favicon.svg',
    );

    const accessibilityResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    expect(accessibilityResults.violations).toEqual([]);
  });
}
