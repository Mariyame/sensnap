import type { ReactNode } from 'react';

/** The small coloured label above each section heading. */
export function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[0.8125rem] font-semibold tracking-[0.08em] text-accent uppercase">
      {children}
    </p>
  );
}
