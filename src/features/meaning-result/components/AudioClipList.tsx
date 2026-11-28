'use client';

import { useId, useState } from 'react';

import { PauseIcon, PlayIcon } from '@/components/icons';
import { Badge } from '@/components/ui';
import { cn } from '@/lib/utils/cn';

import type { AudioClip } from '../types';

type AudioClipListProps = {
  clips: AudioClip[];
};

/** Heights of the bars of the small sound wave shown while a clip plays. */
const waveBars = [
  'h-[6px]',
  'h-[14px]',
  'h-[10px]',
  'h-[18px]',
  'h-[8px]',
  'h-[15px]',
  'h-[11px]',
  'h-[6px]',
  'h-[13px]',
  'h-[9px]',
  'h-[16px]',
  'h-[7px]',
];

/**
 * Generated audio clips where the expression is used.
 * For now "play" only changes what is shown; real audio comes with the TTS service.
 */
export function AudioClipList({ clips }: AudioClipListProps) {
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-3.5 border-t border-dashed border-line-strong pt-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id={headingId} className="text-[1.0625rem] font-semibold">
          Hear it in use
        </h3>
        <Badge>AI-generated audio</Badge>
      </div>
      <ul className="flex flex-col gap-2.5">
        {clips.map((clip, index) => {
          const isPlaying = playingIndex === index;

          return (
            <li
              key={clip.line}
              className={cn(
                'flex items-start gap-3.5 rounded-xl border p-3.5',
                isPlaying ? 'border-accent/30 bg-accent-soft' : 'border-line bg-paper',
              )}
            >
              <button
                type="button"
                aria-label={`${isPlaying ? 'Pause' : 'Play'} clip: ${clip.source}`}
                onClick={() => setPlayingIndex(isPlaying ? null : index)}
                className={cn(
                  'flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full',
                  isPlaying
                    ? 'bg-accent text-white'
                    : 'border border-line-strong bg-surface text-ink',
                )}
              >
                {isPlaying ? (
                  <PauseIcon width={18} height={18} />
                ) : (
                  <PlayIcon width={18} height={18} />
                )}
              </button>
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-subtle">
                  <span className="font-semibold">{clip.source}</span>
                  <span>{isPlaying ? `Playing · ${clip.duration}` : clip.duration}</span>
                </div>
                <p className="font-display leading-normal">“{clip.line}”</p>
                {isPlaying && (
                  <div aria-hidden="true" className="flex h-[18px] items-center gap-[3px]">
                    {waveBars.map((heightClass, barIndex) => (
                      <span
                        key={barIndex}
                        className={cn(
                          'w-[3px] rounded-sm',
                          heightClass,
                          barIndex < waveBars.length / 2 ? 'bg-accent' : 'bg-line-strong',
                        )}
                      />
                    ))}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
