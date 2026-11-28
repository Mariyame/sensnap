import type { IllustrationId } from '../types';

type MeaningIllustrationProps = {
  id: IllustrationId;
};

const descriptions: Record<IllustrationId, string> = {
  pitch: 'A person presenting a rising chart to a listener',
  'fell-through': 'A signed deal slipping through a gap in a bridge',
  'chin-up': 'A person lifting their head with a small smile',
  'bite-off': 'A small person facing a huge sandwich with one big bite taken out',
};

/**
 * Simple drawings that help an expression stick.
 * Later these will be generated images; the drawings are the placeholders.
 */
export function MeaningIllustration({ id }: MeaningIllustrationProps) {
  return (
    <svg
      viewBox="0 0 220 160"
      role="img"
      aria-label={`Illustration: ${descriptions[id]}`}
      className="h-auto w-full max-w-[220px]"
    >
      {renderDrawing(id)}
    </svg>
  );
}

function renderDrawing(id: IllustrationId) {
  switch (id) {
    case 'pitch':
      return (
        <>
          <rect
            x="20"
            y="20"
            width="110"
            height="78"
            rx="8"
            className="fill-surface stroke-ink"
            strokeWidth="3"
          />
          <path
            d="M34 82 L58 64 L78 72 L112 38 M100 38 H112 V50"
            className="fill-none stroke-accent"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="75" y1="98" x2="75" y2="130" className="stroke-ink" strokeWidth="3" />
          <circle cx="150" cy="58" r="14" className="fill-highlight stroke-ink" strokeWidth="3" />
          <path
            d="M130 132 Q150 86 170 132"
            className="fill-highlight stroke-ink"
            strokeWidth="3"
          />
          <line
            x1="138"
            y1="96"
            x2="118"
            y2="78"
            className="stroke-ink"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="196" cy="74" r="11" className="fill-surface stroke-ink" strokeWidth="3" />
          <path d="M180 132 Q196 96 212 132" className="fill-surface stroke-ink" strokeWidth="3" />
        </>
      );
    case 'fell-through':
      return (
        <>
          <path
            d="M10 92 H92 M128 92 H210"
            className="stroke-ink"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M92 92 L100 104 M128 92 L120 106"
            className="stroke-ink"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <g transform="rotate(12 110 47)">
            <rect
              x="86"
              y="18"
              width="48"
              height="58"
              rx="6"
              className="fill-surface stroke-ink"
              strokeWidth="3"
            />
            <path
              d="M98 34 H122 M98 44 H118 M98 54 H114"
              className="stroke-subtle"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
          <path
            d="M110 110 V146 M100 136 L110 146 L120 136"
            className="fill-none stroke-accent"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="6 6"
          />
        </>
      );
    case 'chin-up':
      return (
        <>
          <path
            d="M30 140 Q70 128 110 140 T190 140"
            className="fill-none stroke-accent"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="104" cy="74" r="36" className="fill-highlight stroke-ink" strokeWidth="3" />
          <circle cx="92" cy="66" r="3.5" className="fill-ink" />
          <circle cx="116" cy="66" r="3.5" className="fill-ink" />
          <path
            d="M90 84 Q104 96 118 84"
            className="fill-none stroke-ink"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M170 80 V36 M156 50 L170 36 L184 50"
            className="fill-none stroke-ink"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case 'bite-off':
      return (
        <>
          <path
            d="M70 120 H200 V104 Q135 92 70 104 Z"
            className="fill-highlight-tint stroke-ink"
            strokeWidth="3"
          />
          <path
            d="M70 104 Q135 92 200 104 V86 Q135 74 70 86 Z"
            className="fill-success-soft stroke-ink"
            strokeWidth="3"
          />
          <path
            d="M70 86 Q135 74 200 86 Q200 34 135 30 Q70 34 70 86 Z"
            className="fill-highlight stroke-ink"
            strokeWidth="3"
          />
          <circle cx="78" cy="62" r="14" className="fill-accent-soft" />
          <circle cx="80" cy="84" r="12" className="fill-accent-soft" />
          <circle cx="34" cy="96" r="12" className="fill-highlight stroke-ink" strokeWidth="3" />
          <path
            d="M30 100 Q34 96 38 100"
            className="fill-none stroke-ink"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d="M20 132 Q34 108 48 132" className="fill-highlight stroke-ink" strokeWidth="3" />
        </>
      );
  }
}
