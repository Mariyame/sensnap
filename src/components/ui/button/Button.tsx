import { cva, type VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes } from 'react';

import { cn } from '@/lib/utils/cn';

/**
 * Button styles, exported on their own so a link can look like a button:
 *
 * @example
 * <Link href="/learn" className={buttonVariants({ variant: 'primary' })}>Start learning</Link>
 */
export const buttonVariants = cva(
  // Base: every button is at least 44px tall, the minimum comfortable touch target.
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-ink text-paper hover:bg-ink-soft',
        highlight: 'bg-highlight text-ink hover:bg-highlight-tint',
        secondary: 'border-[1.5px] border-line-strong bg-surface text-ink hover:bg-sand-strong',
        ghost: 'text-ink hover:bg-sand-strong',
      },
      size: {
        sm: 'px-4 text-sm',
        md: 'px-5 text-base',
        lg: 'min-h-13 px-7 text-base sm:text-lg',
      },
      fullWidth: {
        true: 'w-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  fullWidth,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size, fullWidth }), className)}
      {...props}
    />
  );
}
