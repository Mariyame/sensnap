# Sensnap

> Snap a page. Get the sense.

Sensnap is a context dictionary. The learner types, pastes or scans a text, selects a word or an
idiom, and gets **one** meaning — the one used in that sentence — with a simple explanation, a
new example and an illustration.

This repository is the web frontend, built with **Next.js (App Router)**, **TypeScript** and
**Tailwind CSS**.

## Getting started

Requirements: Node.js 20.9 or newer (`nvm use` reads `.nvmrc`).

```bash
npm install
cp .env.example .env.local
npm run dev            # http://localhost:3000
```

There are no pages yet: the project currently holds the design system, SEO setup and tests.
Visiting `/` shows the 404 page until the first page is added.

## Scripts

| Command                 | What it does                                          |
| ----------------------- | ----------------------------------------------------- |
| `npm run dev`           | Start the development server                          |
| `npm run build`         | Build for production                                  |
| `npm run start`         | Serve the production build                            |
| `npm run lint`          | Check code with ESLint                                |
| `npm run format`        | Format every file with Prettier                       |
| `npm run typecheck`     | Check types with TypeScript                           |
| `npm test`              | Run unit and component tests once (Vitest)            |
| `npm run test:watch`    | Re-run tests on every change                          |
| `npm run test:coverage` | Run tests with a coverage report                      |
| `npm run test:e2e`      | Run end-to-end tests on 5 screen sizes (Playwright)   |
| `npm run check`         | Types + lint + format + tests: run before each commit |

The first time you run end-to-end tests, install the browsers: `npx playwright install`.

## Documentation

- [Architecture](docs/ARCHITECTURE.md): folder structure and how the pieces fit
- [Conventions](docs/CONVENTIONS.md): naming, code style, commits
- [Design system](docs/DESIGN-SYSTEM.md): colours, type, components, responsive rules
- [Testing](docs/TESTING.md): what to test and how
- [SEO](docs/SEO.md): how each page describes itself to search engines
