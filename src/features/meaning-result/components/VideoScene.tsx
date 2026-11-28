'use client';

import { useId, useState } from 'react';

import { PauseIcon, PlayIcon } from '@/components/icons';
import { Badge } from '@/components/ui';
import { cn } from '@/lib/utils/cn';

import type { VideoScenario } from '../types';

type VideoSceneProps = {
  scenario: VideoScenario;
};

/**
 * A short generated video story built around the expression.
 * The player shows the scene that is chosen in the list below it.
 * For now "play" only changes what is shown; real video comes with the video service.
 */
export function VideoScene({ scenario }: VideoSceneProps) {
  const [shotIndex, setShotIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const headingId = useId();

  const currentShot = scenario.shots[shotIndex];
  if (!currentShot) {
    return null;
  }

  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-3.5 border-t border-dashed border-line-strong pt-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id={headingId} className="text-[1.0625rem] font-semibold">
          See it in a scene
        </h3>
        <Badge>AI-generated video · {scenario.duration}</Badge>
      </div>

      {/* On phones the player grows with its text; from tablets up it keeps a 16:9 frame. */}
      <div className="flex min-h-56 w-full flex-col justify-between gap-4 overflow-hidden rounded-2xl bg-ink p-4 text-paper sm:aspect-video">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[0.8125rem] font-semibold">{scenario.title}</span>
          <span className="text-xs text-paper/75">
            Scene {shotIndex + 1} of {scenario.shots.length} · {currentShot.time}
          </span>
        </div>
        <div className="flex flex-col items-center gap-3 px-[8%] text-center">
          <button
            type="button"
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex size-15 cursor-pointer items-center justify-center rounded-full bg-highlight text-ink"
          >
            {isPlaying ? <PauseIcon width={22} height={22} /> : <PlayIcon width={22} height={22} />}
          </button>
          <span className="text-[0.8125rem] text-paper/75 italic">{currentShot.scene}</span>
        </div>
        <div className="flex flex-col items-center gap-2.5">
          <span className="rounded-lg bg-black/55 px-3 py-1.5 text-center text-[0.9375rem] leading-snug">
            {currentShot.line}
          </span>
          <div aria-hidden="true" className="grid w-full grid-flow-col gap-1">
            {scenario.shots.map((shot, index) => (
              <span
                key={shot.time}
                className={cn(
                  'h-1 rounded-sm',
                  index <= shotIndex ? 'bg-highlight' : 'bg-white/25',
                )}
              />
            ))}
          </div>
        </div>
      </div>

      <ol className="grid gap-2.5 sm:grid-cols-3">
        {scenario.shots.map((shot, index) => {
          const isCurrent = index === shotIndex;

          return (
            <li key={shot.time} className="flex">
              <button
                type="button"
                aria-pressed={isCurrent}
                onClick={() => setShotIndex(index)}
                className={cn(
                  'flex w-full cursor-pointer flex-col gap-1.5 rounded-xl border-2 px-3.5 py-3 text-left',
                  isCurrent
                    ? 'border-ink bg-surface'
                    : 'border-transparent bg-sand hover:bg-sand-strong',
                )}
              >
                <span className="text-xs font-semibold text-subtle">
                  Scene {index + 1} · {shot.time}
                </span>
                <span className="text-sm leading-snug">{shot.line}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
