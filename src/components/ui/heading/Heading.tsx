import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/utils/cn';

type HeadingLevel = 1 | 2 | 3 | 4;

/** Sizes grow with the screen thanks to clamp(): no breakpoint juggling in pages. */
const sizes = {
  display: 'text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.05]',
  xl: 'text-[clamp(2rem,3.4vw,2.8rem)] leading-tight',
  lg: 'text-2xl sm:text-3xl leading-tight',
  md: 'text-xl leading-snug',
} as const;

export type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  /** The HTML level (h1–h4). Choose it for the page outline, not for the look. */
  level: HeadingLevel;
  /** The visual size. Defaults to a size that matches the level. */
  size?: keyof typeof sizes;
};

const defaultSizeForLevel: Record<HeadingLevel, keyof typeof sizes> = {
  1: 'display',
  2: 'xl',
  3: 'lg',
  4: 'md',
};

export function Heading({ level, size, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;

  return (
    <Tag
      className={cn(
        'font-display font-semibold tracking-tight text-ink',
        sizes[size ?? defaultSizeForLevel[level]],
        className,
      )}
      {...props}
    />
  );
}
