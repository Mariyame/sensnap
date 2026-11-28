import { cva, type VariantProps } from 'class-variance-authority';
import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/utils/cn';

/** Small label, for example the type of a word: "noun", "phrasal verb", "idiom". */
export const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold',
  {
    variants: {
      tone: {
        accent: 'bg-accent-soft text-accent-strong',
        highlight: 'bg-highlight-tint text-highlight-ink',
        success: 'bg-success-soft text-success-ink',
        neutral: 'bg-sand text-muted',
      },
    },
    defaultVariants: {
      tone: 'neutral',
    },
  },
);

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>;

export function Badge({ tone, className, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}
