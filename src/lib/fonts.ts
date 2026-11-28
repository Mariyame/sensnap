import { Fraunces, Inter } from 'next/font/google';

/**
 * Fonts are self-hosted by Next.js at build time: no request to Google
 * from the visitor's browser, and no layout shift while they load.
 * Each font exposes a CSS variable used by the Tailwind theme (globals.css).
 */

/** Body and interface text. */
export const fontSans = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

/** Headings and the reading text the learner selects words from. */
export const fontDisplay = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fraunces',
});
