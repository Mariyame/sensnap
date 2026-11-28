/**
 * Single source of truth for site-wide information.
 * SEO helpers, the manifest, the sitemap and the layout all read from here,
 * so a change (name, URL, description) happens in one place only.
 */

export const siteConfig = {
  name: 'Sensnap',
  tagline: 'Snap a page. Get the sense.',
  description:
    'Snap a photo of a page, or type or paste a text, then select a word or idiom: Sensnap explains the one meaning it has in that sentence, with an explanation, an example and an illustration.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  locale: 'en_US',
  /** Languages the explanations will be offered in. */
  supportedLanguages: ['en', 'fr', 'ar'] as const,
  author: {
    name: 'Mariyam Chemrah',
    url: 'https://mariyamchemrah.com',
  },
  keywords: [
    'context dictionary',
    'meaning in context',
    'idiom meaning',
    'phrasal verbs',
    'English learning',
    'vocabulary',
    'AI dictionary',
  ],
  themeColor: '#1b2430',
  backgroundColor: '#fbfaf6',
} as const;

export type SupportedLanguage = (typeof siteConfig.supportedLanguages)[number];
