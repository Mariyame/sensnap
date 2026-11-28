import type { ElementType, HTMLAttributes } from 'react';

import { cn } from '@/lib/utils/cn';

const widths = {
  /** Reading width: forms, the start screen. */
  narrow: 'max-w-3xl',
  /** Default page width. */
  default: 'max-w-6xl',
  /** App screens with two panels side by side. */
  wide: 'max-w-7xl',
} as const;

/**
 * Side padding grows with the screen, and never gets smaller than the
 * "safe area" (the notch or rounded corners of phones in landscape).
 */
const sidePadding = [
  'pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]',
  'sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))]',
  'lg:px-8',
];

export type ContainerProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  width?: keyof typeof widths;
};

/** Centres content and gives it consistent side padding on every screen size. */
export function Container({
  as: Component = 'div',
  width = 'default',
  className,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn('mx-auto w-full', sidePadding, widths[width], className)}
      {...props}
    />
  );
}
