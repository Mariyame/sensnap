import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/utils/cn';

export type HighlightProps = HTMLAttributes<HTMLElement> & {
  /** "marker" fills the whole word; "underline" paints only the lower half, like a pen stroke. */
  variant?: 'marker' | 'underline';
};

/**
 * The brand's signature: a word marked with a highlighter.
 * Rendered as <mark>, so screen readers announce it as highlighted text.
 */
export function Highlight({ variant = 'marker', className, ...props }: HighlightProps) {
  return (
    <mark
      className={cn(
        'text-inherit',
        variant === 'marker' && 'rounded-md bg-highlight px-1.5 py-px',
        variant === 'underline' &&
          'bg-[linear-gradient(transparent_55%,var(--color-highlight)_55%)] bg-transparent px-1',
        className,
      )}
      {...props}
    />
  );
}
