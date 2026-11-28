import Link from 'next/link';

import { cn } from '@/lib/utils/cn';

const steps = [
  { title: 'Add your text', detail: 'above, any length.' },
  { title: 'Tap a word', detail: 'or drag across an idiom.' },
  { title: 'Learn', detail: 'the one meaning that fits.' },
];

/** Below the text box: an example to try and the three steps. */
export function StartHelp() {
  return (
    <>
      <p className="flex flex-wrap items-center gap-2 text-sm text-muted">
        No text handy?
        <Link
          href="/learn/example"
          className="rounded-full border border-line-strong bg-surface px-3.5 py-2.5 text-ink hover:bg-sand-strong"
        >
          Try the example story
        </Link>
      </p>

      <ol className="grid gap-5 rounded-panel border border-line bg-surface p-6 sm:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="flex items-start gap-3">
            <span
              className={cn(
                'flex size-8 shrink-0 items-center justify-center rounded-lg font-semibold',
                index === 0 ? 'bg-highlight' : 'bg-sand-strong',
              )}
            >
              {index + 1}
            </span>
            <span className="text-[0.9375rem] leading-normal text-muted">
              <strong className="text-ink">{step.title}</strong> {step.detail}
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}
