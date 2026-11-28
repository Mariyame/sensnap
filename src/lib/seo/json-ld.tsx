import { siteConfig } from '@/config/site';

/**
 * Structured data (schema.org) helps search engines understand what the
 * site is and can show richer results. Render <JsonLd> inside a page or layout.
 */

type JsonLdProps = {
  data: Record<string, unknown>;
};

export function JsonLd({ data }: JsonLdProps) {
  // Escaping "<" prevents a value from closing the <script> tag early.
  const json = JSON.stringify(data).replace(/</g, '\\u003c');

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

/** Describes Sensnap as a free educational web application. */
export function createWebApplicationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Any',
    inLanguage: [...siteConfig.supportedLanguages],
    author: { '@type': 'Person', name: siteConfig.author.name, url: siteConfig.author.url },
  };
}
