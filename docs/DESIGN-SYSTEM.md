# Design system

Sensnap looks like a clean page of a book where one word has been marked with a highlighter.
Calm paper backgrounds, dark ink text, one yellow highlight, an indigo accent.

All tokens live in `src/app/globals.css` and are used through Tailwind classes.

## Colours

| Token              | Hex                   | Tailwind example       | Use for                                  |
| ------------------ | --------------------- | ---------------------- | ---------------------------------------- |
| `ink`              | `#1b2430`             | `text-ink`, `bg-ink`   | Main text, primary buttons, dark bands   |
| `ink-soft`         | `#2e3440`             | `hover:bg-ink-soft`    | Hover on dark surfaces                   |
| `paper`            | `#fbfaf6`             | `bg-paper`             | Page background                          |
| `surface`          | `#ffffff`             | `bg-surface`           | Cards and panels                         |
| `sand`             | `#f4f2ec`             | `bg-sand`              | Quiet areas, tips, inactive tabs         |
| `sand-strong`      | `#f1eee4`             | `hover:bg-sand-strong` | Hover on light surfaces, active nav item |
| `line`             | `#e6e2d6`             | `border-line`          | Card borders, dividers                   |
| `line-strong`      | `#d9d4c5`             | `border-line-strong`   | Inputs, secondary buttons                |
| `muted`            | `#4a5462`             | `text-muted`           | Body text that is not the main point     |
| `subtle`           | `#5a6472`             | `text-subtle`          | Labels, captions                         |
| `highlight`        | `#ffd84d`             | `bg-highlight`         | The selected word, key calls to action   |
| `highlight-soft`   | `#fff8dc`             | `bg-highlight-soft`    | The "Meaning here" box                   |
| `highlight-tint`   | `#fff1c2`             | `bg-highlight-tint`    | Idiom badge, hover on highlight          |
| `highlight-ink`    | `#7a4a00`             | `text-highlight-ink`   | Text on highlight tints                  |
| `accent`           | `#3b4cca`             | `text-accent`          | Links, eyebrows, selectable words        |
| `accent-strong`    | `#2a3699`             | `text-accent-strong`   | Text on accent-soft                      |
| `accent-soft`      | `#e9ebfa`             | `bg-accent-soft`       | Clue chips, noun badge, illustrations    |
| `success-soft/ink` | `#d9f2ea` / `#0f5c4a` | `bg-success-soft`      | Phrasal-verb badge                       |

All text/background pairs above pass WCAG AA (4.5:1).

## Typography

| Role                   | Font     | Class                 |
| ---------------------- | -------- | --------------------- |
| Headings, reading text | Fraunces | `font-display`        |
| Interface, body        | Inter    | `font-sans` (default) |

Heading sizes scale with the screen (`clamp()`), see `<Heading>`. Body text is 16–19 px; never
below 14 px for anything a learner must read.

## Components

| Component        | Import                    | Notes                                                                     |
| ---------------- | ------------------------- | ------------------------------------------------------------------------- |
| `Button`         | `@/components/ui`         | `primary`, `highlight`, `secondary`, `ghost`; `sm`, `md`, `lg`            |
| `buttonVariants` | `@/components/ui`         | Style a `<Link>` as a button                                              |
| `Container`      | `@/components/ui`         | `narrow`, `default`, `wide`                                               |
| `Heading`        | `@/components/ui`         | `level` for HTML, `size` for the look                                     |
| `Badge`          | `@/components/ui`         | `accent` (noun), `success` (phrasal verb), `highlight` (idiom), `neutral` |
| `Highlight`      | `@/components/ui`         | `marker` or `underline`, renders `<mark>`                                 |
| `Logo`           | `@/components/brand/logo` | `withWordmark`, `theme`, `size`                                           |

## Responsive design

Mobile first. Breakpoints (Tailwind defaults plus two extras):

| Prefix | Min width | Typical devices            |
| ------ | --------- | -------------------------- |
| (none) | 0         | All phones                 |
| `xs:`  | 360 px    | Most Android phones and up |
| `sm:`  | 640 px    | Large phones in landscape  |
| `md:`  | 768 px    | Tablets portrait           |
| `lg:`  | 1024 px   | Tablets landscape, laptops |
| `xl:`  | 1280 px   | Desktops                   |
| `2xl:` | 1536 px   | Large desktops             |
| `3xl:` | 1920 px   | Full-HD and wider          |

Rules:

- Use `min-h-dvh` instead of `h-screen` (mobile browser bars change the height).
- Touch targets at least 44 px (`min-h-11`).
- Containers respect the notch safe area.
- Grids collapse to one column on phones; two-panel app screens stack the text above the result.
- Every page is checked for horizontal scroll on 5 screen sizes (`tests/e2e/responsive.spec.ts`).

## Accessibility

- One visible focus outline (yellow) for keyboard users, defined globally.
- Animations are disabled when the user prefers reduced motion.
- A "Skip to content" link is in the root layout: each page's `<main>` needs `id="main-content"`.
- Icon-only buttons need an `aria-label`; decorative SVGs get `aria-hidden`.
