import Link from 'next/link';

import { Logo } from '@/components/brand/logo';
import { buttonVariants, Container } from '@/components/ui';

const sectionLinks = [
  { href: '#how-it-works', label: 'How it works' },
  { href: '#why-context', label: 'Why context' },
  { href: '#inside-a-result', label: 'Inside a result' },
];

/** Header of the marketing pages (landing page). */
export function SiteHeader() {
  return (
    <header>
      <Container className="flex items-center justify-between gap-4 py-5">
        <Link href="/" aria-label="Sensnap home">
          <Logo />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-7 text-[0.9375rem] font-medium">
          {/* Section links need room: on phones only the main call to action stays. */}
          <ul className="hidden items-center gap-7 md:flex">
            {sectionLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-ink hover:text-accent">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Link href="/learn" className={buttonVariants({ size: 'sm' })}>
            Start learning
          </Link>
        </nav>
      </Container>
    </header>
  );
}
