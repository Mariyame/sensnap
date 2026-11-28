import type { Metadata } from 'next';

import { siteConfig } from '@/config/site';

/** What each page provides to describe itself to search engines and social networks. */
export type PageSeo = {
  title: string;
  description: string;
  /** Path of the page, starting with "/". Used for the canonical URL. */
  path: string;
  /** Social preview image, relative to the site root. */
  image?: string;
  /** Hide the page from search engines (for example a private area). */
  noIndex?: boolean;
};

/** Default metadata shared by every page. Used once, in the root layout. */
export function createRootMetadata(): Metadata {
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: `${siteConfig.name} · ${siteConfig.tagline}`,
      template: `%s · ${siteConfig.name}`,
    },
    description: siteConfig.description,
    applicationName: siteConfig.name,
    keywords: [...siteConfig.keywords],
    authors: [{ name: siteConfig.author.name, url: siteConfig.author.url }],
    creator: siteConfig.author.name,
    openGraph: {
      type: 'website',
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      url: '/',
      title: siteConfig.name,
      description: siteConfig.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: siteConfig.name,
      description: siteConfig.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
    },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

/**
 * Metadata for a single page. Call it from a page's `metadata` export:
 *
 * @example
 * export const metadata = createPageMetadata({
 *   title: 'Learn',
 *   description: 'Select a word and see what it means in your text.',
 *   path: '/learn',
 * });
 */
export function createPageMetadata({
  title,
  description,
  path,
  image,
  noIndex = false,
}: PageSeo): Metadata {
  const images = image ? [{ url: image, alt: title }] : undefined;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images },
    twitter: { title, description, images: image ? [image] : undefined },
    robots: noIndex ? { index: false, follow: false } : undefined,
  };
}
