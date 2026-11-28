import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils/cn';

export type LogoProps = {
  /** Show the "sensnap" wordmark next to the mark. */
  withWordmark?: boolean;
  /** "light" for light backgrounds, "dark" for dark backgrounds. */
  theme?: 'light' | 'dark';
  /** Height of the mark in pixels. */
  size?: number;
  className?: string;
};

/** The Sensnap mark: lines of text with one highlighted word. */
export function Logo({ withWordmark = true, theme = 'light', size = 36, className }: LogoProps) {
  const tile = theme === 'light' ? '#1B2430' : '#FBFAF6';
  const lines = theme === 'light' ? '#FBFAF6' : '#1B2430';

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        role="img"
        aria-label={withWordmark ? undefined : siteConfig.name}
        aria-hidden={withWordmark ? true : undefined}
      >
        <rect x="2" y="2" width="60" height="60" rx="16" fill={tile} />
        <rect x="14" y="17" width="36" height="5" rx="2.5" fill={lines} opacity="0.4" />
        <rect x="14" y="29.5" width="9" height="5" rx="2.5" fill={lines} opacity="0.4" />
        <rect x="26" y="26.5" width="24" height="11" rx="3.5" fill="#FFD84D" />
        <rect x="14" y="42" width="24" height="5" rx="2.5" fill={lines} opacity="0.4" />
      </svg>
      {withWordmark && (
        <span
          className={cn(
            'font-display text-2xl font-semibold tracking-tight lowercase',
            theme === 'light' ? 'text-ink' : 'text-paper',
          )}
        >
          {siteConfig.name}
        </span>
      )}
    </span>
  );
}
