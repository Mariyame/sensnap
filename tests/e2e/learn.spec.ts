import { expect, test } from '@playwright/test';

test.describe('Learning journey', () => {
  test('from the landing page to a meaning in context', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Start learning' }).first().click();

    await expect(page).toHaveURL('/learn');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('What are you reading today?');

    await page.getByRole('link', { name: 'Continue' }).click();
    await expect(page).toHaveURL('/learn/example');

    await page.getByRole('button', { name: 'fell through' }).click();
    await expect(page.getByRole('heading', { level: 2, name: 'fell through' })).toBeVisible();
  });

  test('the learner can switch to the camera', async ({ page }) => {
    await page.goto('/learn');

    await page.getByRole('tab', { name: /Snap a page/ }).click();

    await expect(page.getByRole('button', { name: 'Start camera' })).toBeVisible();
  });
});

test.describe('SEO of each page', () => {
  for (const path of ['/', '/learn', '/learn/example']) {
    test(`${path} has a title, a description and one h1`, async ({ page }) => {
      await page.goto(path);

      await expect(page).toHaveTitle(/Sensnap/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{50,}/);
      await expect(page.locator('h1')).toHaveCount(1);
    });
  }
});
