import { expect, test } from '@playwright/test';

test.describe('SEO files', () => {
  test('robots.txt is served and points to the sitemap', async ({ request }) => {
    const response = await request.get('/robots.txt');

    expect(response.ok()).toBe(true);
    expect(await response.text()).toContain('Sitemap:');
  });

  test('sitemap.xml is valid XML', async ({ request }) => {
    const response = await request.get('/sitemap.xml');

    expect(response.ok()).toBe(true);
    expect(await response.text()).toContain('<urlset');
  });

  test('the web manifest is served', async ({ request }) => {
    const response = await request.get('/manifest.webmanifest');

    expect(response.ok()).toBe(true);
    expect(await response.json()).toMatchObject({ short_name: 'Sensnap' });
  });
});

test.describe('Security headers', () => {
  test('are sent with every response', async ({ request }) => {
    const response = await request.get('/robots.txt');
    const headers = response.headers();

    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['x-frame-options']).toBe('DENY');
    expect(headers['x-powered-by']).toBeUndefined();
  });
});
