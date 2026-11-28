# SEO

What is already in place:

- **Default metadata** for every page (title template `Page · Sensnap`, description, Open Graph,
  Twitter card, robots) — `src/lib/seo/metadata.ts`, used in `src/app/layout.tsx`.
- **`/robots.txt`**, **`/sitemap.xml`** and **`/manifest.webmanifest`**, generated from
  `src/config/site.ts` and `src/config/routes.ts`.
- **Structured data** (schema.org `WebApplication`) in the root layout — `src/lib/seo/json-ld.tsx`.
- **Self-hosted fonts** and server components by default, for fast loading (Core Web Vitals).
- **Favicon** from `src/app/icon.svg`.

## Adding a page

1. Export its metadata:

   ```tsx
   import { createPageMetadata } from '@/lib/seo/metadata';

   export const metadata = createPageMetadata({
     title: 'Learn a word in context',
     description: 'Paste a text, select a word, and see what it means in that sentence.',
     path: '/learn',
   });
   ```

2. Add the route to `src/config/routes.ts` so it appears in the sitemap.
3. Use exactly one `<h1>` and a logical heading order (`h2`, then `h3`).
4. Give images a meaningful `alt` (or `alt=""` if decorative) and use `next/image`.
5. Add the path to `tests/e2e/responsive.spec.ts`.

## To do when pages exist

- Social preview images: add `opengraph-image.png` (1200 × 630) in `src/app/`.
- Set `NEXT_PUBLIC_SITE_URL` to the real domain in production.
- French and Arabic versions: add locale routes and `alternates.languages` (hreflang), with
  `dir="rtl"` for Arabic.
