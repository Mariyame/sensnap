import type { SVGProps } from 'react';

/**
 * Line icons used across the app. They are decorative by default
 * (hidden from screen readers) and take the colour of the text around them.
 * Give the button or link that holds an icon-only control an aria-label.
 */
type IconProps = SVGProps<SVGSVGElement>;

function lineIconProps(props: IconProps): IconProps {
  return {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    ...props,
  };
}

function solidIconProps(props: IconProps): IconProps {
  return {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'currentColor',
    'aria-hidden': true,
    ...props,
  };
}

export function LinesIcon(props: IconProps) {
  return (
    <svg {...lineIconProps(props)}>
      <path d="M4 6h16M4 12h10M4 18h14" />
    </svg>
  );
}

export function ScanIcon(props: IconProps) {
  return (
    <svg {...lineIconProps(props)}>
      <path d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2M7 9h10M7 13h10M7 17h6" />
    </svg>
  );
}

export function CameraIcon(props: IconProps) {
  return (
    <svg {...lineIconProps(props)}>
      <path d="M4 8h3l2-3h6l2 3h3a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  );
}

export function ImageIcon(props: IconProps) {
  return (
    <svg {...lineIconProps(props)}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <circle cx="9" cy="9" r="2" />
      <path d="M21 15l-5-5L5 21" />
    </svg>
  );
}

export function SelectIcon(props: IconProps) {
  return (
    <svg {...lineIconProps(props)}>
      <path d="M4 12h16M4 12v-3M20 12v-3M9 5l-2 4M15 5l2 4M8 19h8" />
    </svg>
  );
}

export function BulbIcon(props: IconProps) {
  return (
    <svg {...lineIconProps(props)}>
      <path d="M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0012 2z" />
    </svg>
  );
}

export function EyeOffIcon(props: IconProps) {
  return (
    <svg {...lineIconProps(props)}>
      <path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.1A9.8 9.8 0 0112 5c5 0 9 4.5 10 7a13 13 0 01-3 4.2M6.1 6.1C3.9 7.6 2.5 9.8 2 12c1 2.5 5 7 10 7 1.6 0 3.1-.4 4.4-1.1" />
    </svg>
  );
}

export function InfoIcon(props: IconProps) {
  return (
    <svg {...lineIconProps(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8h.01M11 12h1v4h1" />
    </svg>
  );
}

export function SpeakerIcon(props: IconProps) {
  return (
    <svg {...lineIconProps(props)}>
      <path d="M11 5L6 9H3v6h3l5 4V5zM15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13" />
    </svg>
  );
}

export function BookmarkIcon(props: IconProps) {
  return (
    <svg {...lineIconProps(props)}>
      <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
    </svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg {...solidIconProps(props)}>
      <path d="M8 5.5v13a1 1 0 001.5.86l10.5-6.5a1 1 0 000-1.72L9.5 4.64A1 1 0 008 5.5z" />
    </svg>
  );
}

export function PauseIcon(props: IconProps) {
  return (
    <svg {...solidIconProps(props)}>
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}
