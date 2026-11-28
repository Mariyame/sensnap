import { Badge, Container, Heading } from '@/components/ui';
import { MeaningIllustration } from '@/features/meaning-result';

import { SectionEyebrow } from './SectionEyebrow';

const resultParts = [
  { title: 'Meaning here', text: 'the sense used in your text, in one sentence.' },
  { title: 'In simple words', text: 'what it says about your sentence.' },
  { title: 'A new example', text: 'the same meaning in another situation.' },
  { title: 'An illustration', text: 'a picture that helps it stick.' },
  { title: 'Audio and a short video', text: 'hear it and see it used in real situations.' },
  { title: 'Clues and “not this meaning”', text: 'why this sense, and which ones it isn’t.' },
];

export function InsideResult() {
  return (
    <section
      id="inside-a-result"
      aria-labelledby="inside-a-result-title"
      className="scroll-mt-6 border-y border-line bg-surface"
    >
      <Container className="grid items-center gap-14 py-20 lg:grid-cols-2 lg:py-24">
        <div className="flex flex-col gap-5">
          <SectionEyebrow>Inside a result</SectionEyebrow>
          <Heading level={2} id="inside-a-result-title">
            Everything you need to really understand it
          </Heading>
          <ol className="flex flex-col gap-4 text-[1.0625rem] leading-normal">
            {resultParts.map((part, index) => (
              <li key={part.title} className="flex gap-3">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-highlight text-sm font-semibold">
                  {index + 1}
                </span>
                <span>
                  <strong>{part.title}</strong>: {part.text}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-5 rounded-panel border border-line bg-paper p-7">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="font-display text-3xl font-semibold">keep your chin up</span>
            <Badge tone="highlight">idiom</Badge>
          </div>
          <div className="grid items-center gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2.5">
              <p className="text-lg leading-normal font-medium">
                To stay positive and brave when something goes wrong.
              </p>
              <p className="text-[0.9375rem] leading-normal text-muted">
                <strong className="text-ink">Example:</strong> I know you failed the test, but keep
                your chin up. You can retake it.
              </p>
            </div>
            <div className="flex justify-center rounded-2xl bg-accent-soft p-3">
              <MeaningIllustration id="chin-up" />
            </div>
          </div>
          <p className="border-t border-dashed border-line-strong pt-3.5 text-sm text-subtle">
            <strong className="text-ink">Not this meaning:</strong> physically lifting your chin.
          </p>
        </div>
      </Container>
    </section>
  );
}
