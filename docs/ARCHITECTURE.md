# Architecture

## Folder structure

```
sensnap/
├── docs/                    # Project documentation (you are here)
├── public/                  # Static files served as-is (icons, images)
├── tests/
│   └── e2e/                 # Playwright end-to-end tests (real browser, real build)
└── src/
    ├── app/                 # Next.js App Router: routes, layouts, SEO files
    │   ├── layout.tsx       #   Root layout: fonts, default metadata, skip link, JSON-LD
    │   ├── globals.css      #   Tailwind + design tokens
    │   ├── robots.ts        #   → /robots.txt
    │   ├── sitemap.ts       #   → /sitemap.xml
    │   ├── manifest.ts      #   → /manifest.webmanifest
    │   └── icon.svg         #   → favicon
    ├── components/
    │   ├── ui/              # Design-system components (Button, Heading, Badge…)
    │   └── brand/           # Brand assets as components (Logo)
    ├── config/              # Site-wide settings (name, URL, public routes)
    ├── features/            # One folder per product feature (see features/README.md)
    ├── lib/                 # Framework-agnostic helpers
    │   ├── seo/             #   Metadata and structured-data helpers
    │   └── utils/           #   Small utilities (cn)
    └── services/            # Server-only code calling external APIs (LLM, OCR)
```

## How the layers depend on each other

```
app  →  features  →  components/ui, components/brand  →  lib, config
                 ↘  services (server only)
```

An arrow means "may import from". Nothing imports **from** `app`. `components/ui` knows
nothing about Sensnap's features, so it can be reused anywhere.

## Server and client components

Components are **server components by default**: they render on the server and send no
JavaScript to the browser, which is faster and better for SEO. Add `'use client'` at the top of
a file only when it needs state, effects or browser events — and keep that file as small as
possible (for example the word-selection area, not the whole page).

## Where new things go

| I want to add…                     | Put it in                                       |
| ---------------------------------- | ----------------------------------------------- |
| A page                             | `src/app/<route>/page.tsx` + an entry in `config/routes.ts` |
| A reusable visual component        | `src/components/ui/<name>/`                     |
| Something specific to one feature  | `src/features/<feature>/`                       |
| A call to the LLM or another API   | `src/services/`                                 |
| A pure helper used in many places  | `src/lib/`                                      |
| A colour, font or radius           | `src/app/globals.css` (`@theme`)                |
