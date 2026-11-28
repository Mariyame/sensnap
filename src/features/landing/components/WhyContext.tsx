import { Container, Heading, Highlight } from '@/components/ui';

import { SectionEyebrow } from './SectionEyebrow';

const dictionaryMeanings = [
  'An area of ground where a sport is played',
  'How high or low a sound is',
  'A throw of the ball in baseball',
  'A black, sticky substance made from tar',
  'The slope of a roof',
  'A talk that tries to persuade someone',
  'A level or degree of a feeling',
];

export function WhyContext() {
  return (
    <Container
      as="section"
      id="why-context"
      aria-labelledby="why-context-title"
      className="flex scroll-mt-6 flex-col gap-12 py-20 lg:py-24"
    >
      <div className="flex max-w-2xl flex-col gap-3">
        <SectionEyebrow>Why context</SectionEyebrow>
        <Heading level={2} id="why-context-title">
          A dictionary gives you every meaning. You only need one.
        </Heading>
        <p className="text-lg leading-relaxed text-muted">
          Learners lose time and confidence guessing which definition applies. Sensnap does that
          step for you, and shows the clues in your text that point to the answer.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-3.5 rounded-card border border-line bg-sand p-7">
          <h3 className="text-sm font-semibold text-subtle">A regular dictionary: “pitch”</h3>
          <ol className="flex list-decimal flex-col gap-2.5 pl-5 leading-snug text-subtle">
            {dictionaryMeanings.map((meaning) => (
              <li key={meaning}>{meaning}</li>
            ))}
            <li className="list-none">…and more</li>
          </ol>
        </div>

        <div className="flex flex-col gap-4 rounded-card border-2 border-ink bg-surface p-7">
          <h3 className="text-sm font-semibold">Sensnap, reading your sentence</h3>
          <p className="font-display text-xl leading-normal">
            “Sara spent all night polishing her <Highlight>pitch</Highlight> for the new client.”
          </p>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold tracking-[0.08em] text-subtle uppercase">
              Meaning here
            </span>
            <p className="text-lg leading-normal font-medium">
              A short talk that tries to persuade someone to buy, invest or agree.
            </p>
          </div>
          <p className="flex flex-wrap items-center gap-2 text-sm text-muted">
            Clues in your text:
            <span className="rounded-full bg-accent-soft px-2.5 py-1 font-medium text-accent-strong">
              polishing
            </span>
            <span className="rounded-full bg-accent-soft px-2.5 py-1 font-medium text-accent-strong">
              new client
            </span>
          </p>
        </div>
      </div>
    </Container>
  );
}
