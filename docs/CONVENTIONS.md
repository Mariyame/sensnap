# Coding conventions

The goal: code a teammate can read once and understand. When in doubt, choose the clearer
option over the shorter one.

## Naming

| What                    | Convention                                      | Example                         |
| ----------------------- | ----------------------------------------------- | ------------------------------- |
| Component files         | PascalCase                                      | `Button.tsx`, `MeaningCard.tsx` |
| Component folders       | kebab-case                                      | `components/ui/button/`         |
| Other files             | kebab-case                                      | `json-ld.tsx`, `site.ts`        |
| Hooks                   | `use` + PascalCase                              | `useWordSelection.ts`           |
| Test files              | same name + `.test`                             | `Button.test.tsx`               |
| E2E test files          | kebab-case + `.spec`                            | `tests/e2e/seo.spec.ts`         |
| Components and types    | PascalCase                                      | `MeaningCard`, `PageSeo`        |
| Functions and variables | camelCase, verbs for functions                  | `createPageMetadata`, `isSaved` |
| Booleans                | `is`, `has`, `can`, `should`                    | `isLoading`, `hasError`         |
| Constants               | camelCase (UPPER_CASE only for env-like values) | `siteConfig`, `PORT`            |
| Routes (URLs)           | kebab-case                                      | `/my-words`                     |

## Components

- One component per file, exported by name (no default exports, except where Next.js requires
  them: `page.tsx`, `layout.tsx`, `robots.ts`…).
- Props type named `<Component>Props`, declared above the component.
- Each component folder has an `index.ts` that re-exports it; import from the folder:
  `import { Button } from '@/components/ui';`
- Use semantic HTML first (`<button>`, `<a>`, `<nav>`, `<main>`, `<mark>`), then style it.
- Every interactive element is reachable with the keyboard and at least 44 × 44 px.

## TypeScript

- `strict` mode is on; do not use `any`. If a type is really unknown, use `unknown` and narrow it.
- Use `type` for props and data shapes.
- Import types with `import type { … }` (enforced by ESLint).
- Validate data coming from outside (LLM responses, user input) before trusting it.

## Styling

- Tailwind classes only; no inline `style` and no hard-coded hex colours. Use the tokens
  (`bg-paper`, `text-ink`, `bg-highlight`). A missing colour is added in `globals.css`.
- Mobile first: write the phone style, then add `sm:`, `md:`, `lg:` for bigger screens.
- Combine conditional classes with `cn()`; components with variants use `cva()`.
- Prettier sorts Tailwind classes automatically — do not sort them by hand.

## Imports

Order (Prettier keeps the formatting, you keep the order):

1. External packages (`react`, `next`, …)
2. Internal absolute imports (`@/…`)
3. Relative imports (`./…`)
4. Styles

Separate groups with an empty line. Always use `@/` instead of `../../`.

## Comments

Explain **why**, not what. A function whose name says what it does needs no comment;
a surprising decision does. Public helpers get a short JSDoc with an `@example`.

## Git

- Branches: `feature/word-selection`, `fix/button-focus`, `chore/update-deps`.
- Commits follow [Conventional Commits](https://www.conventionalcommits.org):
  `feat: add meaning card`, `fix: keep focus on selected word`, `test: cover badge tones`.
- Run `npm run check` before pushing.
