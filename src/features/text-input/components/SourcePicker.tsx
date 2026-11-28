'use client';

import Link from 'next/link';
import { useId, useState } from 'react';

import { CameraIcon, ImageIcon, LinesIcon } from '@/components/icons';
import { buttonVariants } from '@/components/ui';
import { cn } from '@/lib/utils/cn';

import { PhotoPanel, ScanPanel, TextPanel } from './SourcePanels';

const sources = [
  { id: 'text', label: 'Type or paste', hint: 'Write or paste any text', Icon: LinesIcon },
  { id: 'scan', label: 'Snap a page', hint: 'Use your camera on paper', Icon: CameraIcon },
  { id: 'photo', label: 'Upload a photo', hint: 'A picture or screenshot', Icon: ImageIcon },
] as const;

type SourceId = (typeof sources)[number]['id'];

/** Step 1 of the app: choose how to bring the text in. */
export function SourcePicker() {
  const [activeSource, setActiveSource] = useState<SourceId>('text');
  const baseId = useId();
  const panelId = `${baseId}-panel`;
  const tabId = (source: SourceId) => `${baseId}-tab-${source}`;

  return (
    <div className="flex flex-col gap-6">
      <div role="tablist" aria-label="How to add your text" className="grid gap-3 sm:grid-cols-3">
        {sources.map(({ id, label, hint, Icon }) => {
          const isActive = id === activeSource;

          return (
            <button
              key={id}
              id={tabId(id)}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={panelId}
              onClick={() => setActiveSource(id)}
              className={cn(
                'flex min-h-11 cursor-pointer flex-col items-start gap-1 rounded-2xl border-2 px-5 py-4 text-left transition-colors',
                isActive
                  ? 'border-ink bg-surface'
                  : 'border-transparent bg-sand hover:bg-sand-strong',
              )}
            >
              <span className="flex items-center gap-2 font-semibold">
                <Icon width={18} height={18} />
                {label}
              </span>
              <span className="text-[0.8125rem] text-subtle">{hint}</span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={panelId} aria-labelledby={tabId(activeSource)}>
        {activeSource === 'text' && <TextPanel />}
        {activeSource === 'scan' && <ScanPanel />}
        {activeSource === 'photo' && <PhotoPanel />}
      </div>

      <div className="flex justify-end">
        {/* Until the meaning API exists, Continue opens the example story. */}
        <Link href="/learn/example" className={buttonVariants({ size: 'lg' })}>
          Continue
        </Link>
      </div>
    </div>
  );
}
