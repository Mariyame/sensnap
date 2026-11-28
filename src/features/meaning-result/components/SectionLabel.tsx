import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/utils/cn';

/** Small uppercase label above a part of the result, like "Meaning here". */
export function SectionLabel({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn('text-xs font-semibold tracking-[0.08em] text-subtle uppercase', className)}
      {...props}
    />
  );
}
