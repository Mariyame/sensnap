import { describe, expect, it } from 'vitest';

import { siteConfig } from '@/config/site';

import manifest from './manifest';
import robots from './robots';
import sitemap from './sitemap';

describe('robots.txt', () => {
  it('points search engines to the sitemap', () => {
    expect(robots().sitemap).toBe(`${siteConfig.url}/sitemap.xml`);
  });

  it('keeps API routes out of search results', () => {
    expect(robots().rules).toEqual([{ userAgent: '*', allow: '/', disallow: ['/api/'] }]);
  });
});

describe('sitemap.xml', () => {
  it('lists every public page', () => {
    const urls = sitemap().map((entry) => new URL(entry.url).pathname);

    expect(urls).toEqual(['/', '/learn', '/learn/example']);
  });

  it('lists only absolute URLs on the site', () => {
    for (const entry of sitemap()) {
      expect(entry.url.startsWith(siteConfig.url)).toBe(true);
    }
  });
});

describe('manifest', () => {
  it('uses the brand colours', () => {
    expect(manifest()).toMatchObject({
      theme_color: siteConfig.themeColor,
      background_color: siteConfig.backgroundColor,
    });
  });
});
