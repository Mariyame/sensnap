import type { MetadataRoute } from 'next';

import { publicRoutes } from '@/config/routes';
import { siteConfig } from '@/config/site';

/** Generates /sitemap.xml from the routes declared in src/config/routes.ts */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return publicRoutes.map((route) => ({
    url: new URL(route.path, siteConfig.url).toString(),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
