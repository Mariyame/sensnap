import { expect, test } from '@playwright/test';

/**
 * Runs on every device in playwright.config.ts.
 * Add each new page to `pages` once it exists: the test then checks that it
 * never scrolls sideways, on any screen size.
 */
const pages = ['/', '/learn', '/learn/example'];

for (const path of pages) {
  test(`${path} has no horizontal scroll`, async ({ page }) => {
    await page.goto(path);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );

    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test('the viewport is set for mobile devices', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('meta[name="viewport"]')).toHaveAttribute(
    'content',
    /width=device-width/,
  );
});
