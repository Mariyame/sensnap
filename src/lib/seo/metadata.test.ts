import { describe, expect, it } from 'vitest';

import { siteConfig } from '@/config/site';

import { createPageMetadata, createRootMetadata } from './metadata';

describe('createRootMetadata', () => {
  it('uses the site name in the title template', () => {
    const metadata = createRootMetadata();

    expect(metadata.title).toEqual({
      default: `${siteConfig.name} · ${siteConfig.tagline}`,
      template: `%s · ${siteConfig.name}`,
    });
  });

  it('sets the base URL used for absolute links', () => {
    expect(createRootMetadata().metadataBase?.toString()).toBe(new URL(siteConfig.url).toString());
  });
});

describe('createPageMetadata', () => {
  const page = { title: 'Learn', description: 'Select a word.', path: '/learn' };

  it('sets a canonical URL from the path', () => {
    expect(createPageMetadata(page).alternates?.canonical).toBe('/learn');
  });

  it('is indexable by default', () => {
    expect(createPageMetadata(page).robots).toBeUndefined();
  });

  it('can hide a page from search engines', () => {
    expect(createPageMetadata({ ...page, noIndex: true }).robots).toEqual({
      index: false,
      follow: false,
    });
  });

  it('adds the social image when one is given', () => {
    const metadata = createPageMetadata({ ...page, image: '/og/learn.png' });

    expect(metadata.openGraph?.images).toEqual([{ url: '/og/learn.png', alt: 'Learn' }]);
  });
});
