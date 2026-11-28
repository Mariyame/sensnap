import Link from 'next/link';

import { Logo } from '@/components/brand/logo';
import { Container } from '@/components/ui';

const explanationLanguages = [
  { value: 'en', label: 'English' },
  { value: 'fr', label: 'Français' },
  { value: 'ar', label: 'العربية' },
];

/**
 * Header of the app screens.
 * "My words" and "History" are shown as coming soon until those pages exist.
 */
export function AppHeader() {
  return (
    <header className="border-b border-line bg-surface">
      <Container width="wide" className="flex flex-wrap items-center justify-between gap-3 py-3.5">
        <Link href="/" aria-label="Sensnap home">
          <Logo size={32} />
        </Link>
        <div className="flex flex-wrap items-center gap-4">
          <nav aria-label="App" className="flex gap-1.5 text-sm font-medium">
            <Link href="/learn" className="rounded-lg bg-sand-strong px-3.5 py-2.5 text-ink">
              Learn
            </Link>
            <span aria-disabled="true" title="Coming soon" className="px-3.5 py-2.5 text-subtle">
              My words
            </span>
            <span aria-disabled="true" title="Coming soon" className="px-3.5 py-2.5 text-subtle">
              History
            </span>
          </nav>
          <label className="flex items-center gap-2 text-sm text-muted">
            Explain in
            <select
              defaultValue="en"
              className="min-h-11 rounded-lg border border-line-strong bg-surface px-2.5 text-sm text-ink"
            >
              {explanationLanguages.map((language) => (
                <option key={language.value} value={language.value}>
                  {language.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </Container>
    </header>
  );
}
