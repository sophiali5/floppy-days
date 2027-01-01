import { useId } from 'react';

/** Pixel-art SVG icons for desktop items. Strokes use currentColor (inherits --ink from parent). */

const SVG_PROPS = {
  viewBox: '0 0 40 40',
  fill: 'none',
  'aria-hidden': true,
  style: { width: '100%', height: '100%' },
} as const;

export function NewDiskIcon() {
  return (
    <svg {...SVG_PROPS}>
      <rect
        x="18"
        y="6"
        width="4"
        height="28"
        rx="2"
        fill="currentColor"
        opacity="0.45"
      />
      <rect
        x="6"
        y="18"
        width="28"
        height="4"
        rx="2"
        fill="currentColor"
        opacity="0.45"
      />
    </svg>
  );
}

export function TodayIcon() {
  const id = useId();
  const clip = `today-${id}`;
  /* Body: x=3,y=4 → 34×33. Grid rows at y=18,24,30 (5px tall) all end ≤35, inside body. */
  const cols = [7, 14, 21, 28];
  const rows = [18, 24, 30];
  const colors = [
    '#c9b6ec',
    '#f7bfd0',
    '#fbe3a1',
    '#bfe3d0',
    '#bfe1ea',
    '#c9b6ec',
    '#f7bfd0',
    '#fbe3a1',
    '#bfe3d0',
    '#bfe1ea',
    '#c9b6ec',
    '#f7bfd0',
  ];
  return (
    <svg {...SVG_PROPS}>
      <defs>
        <clipPath id={clip}>
          <rect x="3" y="4" width="34" height="33" rx="2" />
        </clipPath>
      </defs>
      {/* Body */}
      <rect
        x="3"
        y="4"
        width="34"
        height="33"
        rx="2"
        fill="#fffdf6"
        stroke="currentColor"
        strokeWidth="2"
      />
      {/* Pink header band */}
      <rect x="3" y="4" width="34" height="12" rx="2" fill="#f7bfd0" />
      <rect x="3" y="10" width="34" height="6" fill="#f7bfd0" />
      <rect
        x="3"
        y="4"
        width="34"
        height="12"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      {/* Day grid — clipped so squares can't escape the body */}
      <g clipPath={`url(#${clip})`}>
        {rows.flatMap((y, ri) =>
          cols.map((x, ci) => (
            <rect
              key={`${ri}-${ci}`}
              x={x}
              y={y}
              width="5"
              height="5"
              rx="1"
              fill={colors[ri * 4 + ci]}
            />
          ))
        )}
      </g>
      {/* Body border drawn on top so it covers any clipped edge */}
      <rect
        x="3"
        y="4"
        width="34"
        height="33"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

export function FloppyIcon() {
  return (
    <svg {...SVG_PROPS}>
      {/* Body */}
      <rect
        x="3"
        y="3"
        width="34"
        height="34"
        rx="3"
        fill="#c9b6ec"
        stroke="currentColor"
        strokeWidth="2"
      />
      {/* Write-protect notch */}
      <rect
        x="27"
        y="3"
        width="7"
        height="7"
        fill="#8c7f7a"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {/* Label area */}
      <rect
        x="6"
        y="6"
        width="18"
        height="12"
        rx="1"
        fill="#fffdf6"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {/* Shutter */}
      <rect
        x="6"
        y="24"
        width="28"
        height="11"
        rx="1"
        fill="#8c7f7a"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {/* Shutter slot */}
      <rect x="14" y="26" width="12" height="7" rx="1" fill="#3b3030" />
    </svg>
  );
}

export function MosaicIcon() {
  /* 3×3 grid of pastel squares on a cream background. */
  const cells = [
    { x: 5, y: 5, fill: '#f7bfd0' },
    { x: 15, y: 5, fill: '#c9b6ec' },
    { x: 25, y: 5, fill: '#bfe3d0' },
    { x: 5, y: 15, fill: '#fbe3a1' },
    { x: 15, y: 15, fill: '#bfe1ea' },
    { x: 25, y: 15, fill: '#f7bfd0' },
    { x: 5, y: 25, fill: '#bfe3d0' },
    { x: 15, y: 25, fill: '#c9b6ec' },
    { x: 25, y: 25, fill: '#fbe3a1' },
  ];
  return (
    <svg {...SVG_PROPS}>
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="3"
        fill="#fffdf6"
        stroke="currentColor"
        strokeWidth="2"
      />
      {cells.map(({ x, y, fill }) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="9"
          height="9"
          rx="1"
          fill={fill}
        />
      ))}
    </svg>
  );
}

export function LibraryIcon() {
  return (
    <svg {...SVG_PROPS}>
      {/* Back file */}
      <rect
        x="13"
        y="4"
        width="22"
        height="27"
        rx="2"
        fill="#fbe3a1"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {/* Mid file */}
      <rect
        x="8"
        y="8"
        width="22"
        height="27"
        rx="2"
        fill="#bfe3d0"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {/* Front file */}
      <rect
        x="3"
        y="12"
        width="22"
        height="26"
        rx="2"
        fill="#fffdf6"
        stroke="currentColor"
        strokeWidth="2"
      />
      {/* Content lines */}
      <rect
        x="7"
        y="20"
        width="12"
        height="2"
        rx="1"
        fill="currentColor"
        opacity="0.25"
      />
      <rect
        x="7"
        y="25"
        width="9"
        height="2"
        rx="1"
        fill="currentColor"
        opacity="0.25"
      />
      <rect
        x="7"
        y="30"
        width="11"
        height="2"
        rx="1"
        fill="currentColor"
        opacity="0.25"
      />
    </svg>
  );
}

export function SettingsIcon() {
  /* Three horizontal slider tracks with square knobs at different positions. */
  const sliders = [
    { y: 9, knobX: 10 },
    { y: 20, knobX: 22 },
    { y: 31, knobX: 14 },
  ];
  return (
    <svg {...SVG_PROPS}>
      {sliders.map(({ y, knobX }) => (
        <g key={y}>
          <rect
            x="4"
            y={y + 3}
            width="32"
            height="3"
            rx="1.5"
            fill="currentColor"
            opacity="0.2"
          />
          <rect
            x={knobX}
            y={y}
            width="9"
            height="9"
            rx="2"
            fill="#fffdf6"
            stroke="currentColor"
            strokeWidth="2"
          />
        </g>
      ))}
    </svg>
  );
}

export function TrashIcon() {
  return (
    <svg {...SVG_PROPS}>
      {/* Handle */}
      <rect
        x="15"
        y="2"
        width="10"
        height="5"
        rx="2"
        fill="#fffdf6"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {/* Lid */}
      <rect
        x="5"
        y="8"
        width="30"
        height="5"
        rx="1"
        fill="#fffdf6"
        stroke="currentColor"
        strokeWidth="2"
      />
      {/* Body */}
      <rect
        x="8"
        y="14"
        width="24"
        height="23"
        rx="2"
        fill="#fffdf6"
        stroke="currentColor"
        strokeWidth="2"
      />
      {/* Vertical stripes */}
      <rect
        x="14"
        y="18"
        width="2"
        height="15"
        rx="1"
        fill="currentColor"
        opacity="0.25"
      />
      <rect
        x="19"
        y="18"
        width="2"
        height="15"
        rx="1"
        fill="currentColor"
        opacity="0.25"
      />
      <rect
        x="24"
        y="18"
        width="2"
        height="15"
        rx="1"
        fill="currentColor"
        opacity="0.25"
      />
    </svg>
  );
}
