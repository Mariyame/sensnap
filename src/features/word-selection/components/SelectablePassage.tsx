import { cn } from '@/lib/utils/cn';

import type { PassageSegment } from '../types';

type SelectablePassageProps = {
  segments: PassageSegment[];
  selectedId: string | null;
  onSelect: (meaningId: string) => void;
};

/**
 * The learner's text. Selectable expressions are real buttons, so they work
 * with a mouse, a finger and the keyboard (Tab, then Enter or Space).
 */
export function SelectablePassage({ segments, selectedId, onSelect }: SelectablePassageProps) {
  return (
    <p className="font-display text-xl leading-[1.9] sm:text-[1.45rem]">
      {segments.map((segment, index) => {
        const { meaningId } = segment;

        if (!meaningId) {
          return <span key={index}>{segment.text}</span>;
        }

        const isSelected = meaningId === selectedId;

        return (
          <button
            key={index}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(meaningId)}
            className={cn(
              'cursor-pointer rounded-md px-1 text-left transition-colors',
              isSelected
                ? 'border-b-[3px] border-ink bg-highlight'
                : 'border-b-2 border-dotted border-accent hover:bg-highlight-tint',
            )}
          >
            {segment.text}
          </button>
        );
      })}
    </p>
  );
}
