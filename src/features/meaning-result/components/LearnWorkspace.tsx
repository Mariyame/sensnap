'use client';

import Link from 'next/link';
import { useState } from 'react';

import { InfoIcon } from '@/components/icons';
import { SelectablePassage } from '@/features/word-selection';

import type { DemoStory } from '../data/demo-story';
import { MeaningPanel } from './MeaningPanel';

type LearnWorkspaceProps = {
  story: DemoStory;
};

/**
 * The learning screen: the text on one side, the meaning of the selected
 * expression on the other. On phones and tablets the meaning goes below the text.
 */
export function LearnWorkspace({ story }: LearnWorkspaceProps) {
  const [selectedId, setSelectedId] = useState(story.initialMeaningId);
  const [savedIds, setSavedIds] = useState<ReadonlySet<string>>(new Set());

  const selectedMeaning = story.meanings[selectedId];

  function toggleSaved(meaningId: string) {
    setSavedIds((previous) => {
      const next = new Set(previous);
      if (next.has(meaningId)) {
        next.delete(meaningId);
      } else {
        next.add(meaningId);
      }
      return next;
    });
  }

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
      <section
        aria-labelledby="your-text-title"
        className="flex min-w-0 flex-col gap-4 lg:flex-[1_1_420px]"
      >
        <div className="flex items-center justify-between gap-3">
          <h1 id="your-text-title" className="text-[0.9375rem] font-semibold text-muted">
            Your text · {story.title}
          </h1>
          <Link href="/learn" className="text-sm font-medium text-accent hover:text-accent-strong">
            Edit text
          </Link>
        </div>
        <div className="rounded-panel border border-line bg-surface p-5 sm:p-8">
          <SelectablePassage
            segments={story.segments}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>
        <p className="flex items-center gap-2.5 rounded-xl bg-sand px-4 py-3 text-sm text-muted">
          <InfoIcon className="shrink-0 text-accent" width={18} height={18} />
          Tap any underlined expression to see what it means here.
        </p>
      </section>

      {selectedMeaning && (
        <MeaningPanel
          // A new key resets the audio and video players when another expression is chosen.
          key={selectedMeaning.id}
          meaning={selectedMeaning}
          isSaved={savedIds.has(selectedMeaning.id)}
          onToggleSave={() => toggleSaved(selectedMeaning.id)}
        />
      )}
    </div>
  );
}
