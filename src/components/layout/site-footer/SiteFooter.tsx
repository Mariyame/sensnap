import { siteConfig } from '@/config/site';
import { Container } from '@/components/ui';

/** Footer of the marketing pages. */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <Container className="flex flex-wrap items-center justify-between gap-4 pt-8 pb-12 text-sm text-subtle">
        <span className="font-display text-lg font-semibold text-ink lowercase">
          {siteConfig.name}
        </span>
        <span>
          An AI engineering project by {siteConfig.author.name} · {year}
        </span>
      </Container>
    </footer>
  );
}
