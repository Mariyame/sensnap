import Link from 'next/link';

import { buttonVariants, Container, Heading } from '@/components/ui';

export function FinalCta() {
  return (
    <Container as="section" aria-labelledby="final-cta-title" className="py-20 lg:py-24">
      <div className="flex flex-wrap items-center justify-between gap-8 rounded-[1.75rem] bg-ink p-9 text-paper sm:p-14 lg:p-[4.5rem]">
        <div className="flex max-w-2xl flex-col gap-3">
          <Heading level={2} id="final-cta-title" className="text-paper">
            Stuck on a word right now?
          </Heading>
          <p className="text-lg leading-relaxed text-paper/80">
            Snap the page or paste the text, select the word, and see what it means in that
            sentence.
          </p>
        </div>
        <Link href="/learn" className={buttonVariants({ variant: 'highlight', size: 'lg' })}>
          Start learning
        </Link>
      </div>
    </Container>
  );
}
