import { BulbIcon, ScanIcon, SelectIcon } from '@/components/icons';
import { Container, Heading } from '@/components/ui';
import { cn } from '@/lib/utils/cn';

import { SectionEyebrow } from './SectionEyebrow';

const steps = [
  {
    title: 'Bring your text',
    text: 'Snap a photo of a page from a book or worksheet, or type or paste a text from an article or email.',
    Icon: ScanIcon,
    isHighlighted: false,
  },
  {
    title: 'Select the word',
    text: 'Tap a single word, or drag across a whole expression like “keep your chin up”.',
    Icon: SelectIcon,
    isHighlighted: false,
  },
  {
    title: 'Get the meaning that fits',
    text: 'Sensnap reads the whole passage and explains only the sense used there, with an example, an illustration, audio and a short video.',
    Icon: BulbIcon,
    isHighlighted: true,
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="scroll-mt-6 border-y border-line bg-surface"
    >
      <Container className="flex flex-col gap-12 py-20 lg:py-24">
        <div className="flex max-w-2xl flex-col gap-3">
          <SectionEyebrow>How it works</SectionEyebrow>
          <Heading level={2} id="how-it-works-title">
            Three steps, one clear answer
          </Heading>
        </div>
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map(({ title, text, Icon, isHighlighted }, index) => (
            <li
              key={title}
              className="flex flex-col gap-4 rounded-card border border-line bg-paper p-7"
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    'flex size-13 items-center justify-center rounded-2xl',
                    isHighlighted ? 'bg-highlight text-ink' : 'bg-ink text-highlight',
                  )}
                >
                  <Icon width={26} height={26} />
                </span>
                <span
                  aria-hidden="true"
                  className="font-display text-4xl font-semibold text-line-strong"
                >
                  {index + 1}
                </span>
              </div>
              <Heading level={3} size="md">
                {title}
              </Heading>
              <p className="leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
