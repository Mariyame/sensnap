import Link from 'next/link';

import { Badge, buttonVariants, Container, Heading, Highlight } from '@/components/ui';

import { HeroDemoCard } from './HeroDemoCard';

export function Hero() {
  return (
    <Container
      as="section"
      aria-labelledby="hero-title"
      className="grid items-center gap-14 pt-10 pb-20 sm:pt-14 lg:grid-cols-2 lg:pb-24"
    >
      <div className="flex flex-col gap-6">
        <Badge tone="accent" className="self-start px-3 py-1.5 text-[0.8125rem]">
          A dictionary that reads the sentence first
        </Badge>
        <Heading level={1} id="hero-title">
          The meaning that fits <Highlight variant="underline">your sentence</Highlight>.
        </Heading>
        <p className="max-w-xl text-lg leading-relaxed text-muted sm:text-[1.1875rem]">
          Snap a photo of a page, or type or paste a text. Select the word or idiom you’re stuck
          on. Sensnap explains what it means right there, with a clear explanation, an example and
          a picture. No list of twenty definitions to choose from.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/learn" className={buttonVariants({ size: 'lg' })}>
            Start learning
          </Link>
          <a href="#how-it-works" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
            See how it works
          </a>
        </div>
        <p className="text-sm text-subtle">Works with single words, phrasal verbs and idioms.</p>
      </div>
      <HeroDemoCard />
    </Container>
  );
}
