import { BookmarkIcon, SpeakerIcon } from '@/components/icons';
import { Badge, Button } from '@/components/ui';

import { badgeToneFor } from '../lib/badge-tone';
import type { Meaning } from '../types';
import { AudioClipList } from './AudioClipList';
import { MeaningIllustration } from './MeaningIllustration';
import { SectionLabel } from './SectionLabel';
import { VideoScene } from './VideoScene';

type MeaningPanelProps = {
  meaning: Meaning;
  isSaved: boolean;
  onToggleSave: () => void;
};

/** The result for one selected expression: meaning, explanation, example and media. */
export function MeaningPanel({ meaning, isSaved, onToggleSave }: MeaningPanelProps) {
  return (
    <section
      aria-labelledby="meaning-title"
      aria-live="polite"
      className="flex min-w-0 flex-col gap-6 rounded-panel border border-line bg-surface p-5 sm:p-7 lg:flex-[1_1_520px]"
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <h2
              id="meaning-title"
              className="font-display text-3xl leading-tight font-semibold sm:text-[2.125rem]"
            >
              {meaning.term}
            </h2>
            <Badge tone={badgeToneFor(meaning.type)}>{meaning.type}</Badge>
          </div>
          <p className="text-sm text-subtle">{meaning.base}</p>
        </div>
        <div className="flex gap-2">
          {/* Pronunciation comes with the text-to-speech service. */}
          <button
            type="button"
            aria-label={`Listen to “${meaning.term}”`}
            className="flex size-11 cursor-pointer items-center justify-center rounded-xl border border-line-strong bg-surface hover:bg-sand-strong"
          >
            <SpeakerIcon />
          </button>
          <Button
            variant={isSaved ? 'primary' : 'secondary'}
            size="sm"
            aria-pressed={isSaved}
            onClick={onToggleSave}
            className="rounded-xl"
          >
            <BookmarkIcon width={18} height={18} />
            {isSaved ? 'Saved' : 'Save'}
          </Button>
        </div>
      </header>

      <div className="flex flex-col gap-2 rounded-2xl bg-highlight-soft p-5 sm:px-6">
        <SectionLabel className="text-highlight-ink">Meaning here</SectionLabel>
        <p className="text-xl leading-snug font-medium">{meaning.meaning}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <SectionLabel>In simple words</SectionLabel>
            <p className="leading-relaxed">{meaning.simple}</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <SectionLabel>Another example</SectionLabel>
            <p className="rounded-xl bg-sand px-3.5 py-3 font-display text-lg leading-normal">
              {meaning.example}
            </p>
          </div>
        </div>
        <figure className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-accent-soft p-3.5">
          <MeaningIllustration id={meaning.illustration} />
          <figcaption className="text-center text-[0.8125rem] text-accent-strong">
            {meaning.caption}
          </figcaption>
        </figure>
      </div>

      <AudioClipList clips={meaning.audio} />
      <VideoScene scenario={meaning.video} />

      <div className="grid gap-4 border-t border-dashed border-line-strong pt-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <SectionLabel>Clues in your text</SectionLabel>
          <ul className="flex flex-wrap gap-2">
            {meaning.clues.map((clue) => (
              <li
                key={clue}
                className="rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent-strong"
              >
                {clue}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <SectionLabel>Not this meaning</SectionLabel>
          <p className="text-[0.9375rem] leading-normal text-muted">{meaning.notThis}</p>
        </div>
      </div>

      {/* These follow-ups will call the meaning API in a later step. */}
      <div className="flex flex-wrap gap-2.5">
        <Button variant="secondary" size="sm">
          Explain it simpler
        </Button>
        <Button variant="secondary" size="sm">
          Give me another example
        </Button>
        <Button variant="secondary" size="sm">
          Quiz me on it
        </Button>
      </div>
    </section>
  );
}
