/**
 * Public routes that search engines should index.
 *
 * Add an entry here each time a page is implemented: the sitemap is
 * generated from this list, so a page missing from it will not be submitted
 * to search engines.
 */

export type PublicRoute = {
  /** Path starting with "/", for example "/learn". */
  path: string;
  changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
  /** 0.0 to 1.0 — how important this page is compared to the others. */
  priority: number;
};

export const publicRoutes: PublicRoute[] = [
  { path: '/', changeFrequency: 'monthly', priority: 1 },
  { path: '/learn', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/learn/example', changeFrequency: 'monthly', priority: 0.6 },
];
