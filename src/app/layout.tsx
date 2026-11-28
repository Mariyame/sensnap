import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { siteConfig } from '@/config/site';
import { fontDisplay, fontSans } from '@/lib/fonts';
import { createWebApplicationSchema, JsonLd } from '@/lib/seo/json-ld';
import { createRootMetadata } from '@/lib/seo/metadata';
import { cn } from '@/lib/utils/cn';

import './globals.css';

export const metadata: Metadata = createRootMetadata();

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // Lets content use the full screen on phones with a notch; pages add safe-area padding.
  viewportFit: 'cover',
  themeColor: siteConfig.themeColor,
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" dir="ltr" className={cn(fontSans.variable, fontDisplay.variable)}>
      <body className="min-h-dvh">
        {/* Lets keyboard and screen-reader users jump past the navigation. */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper"
        >
          Skip to content
        </a>
        {children}
        <JsonLd data={createWebApplicationSchema()} />
      </body>
    </html>
  );
}
