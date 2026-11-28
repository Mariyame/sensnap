import type { ReactNode } from 'react';

import { AppHeader } from '@/components/layout/app-header';

/** Layout of the app screens: app header, then the screen. */
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <AppHeader />
      <main id="main-content">{children}</main>
    </>
  );
}
