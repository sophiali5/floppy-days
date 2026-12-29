/** Simple pixel-art SVG icons for desktop items. All strokes use currentColor (inherits --ink). */

export function FloppyIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
      {/* Body */}
      <rect x="3" y="3" width="34" height="34" rx="3" fill="#c9b6ec" stroke="currentColor" strokeWidth="2" />
      {/* Write-protect notch */}
      <rect x="27" y="3" width="7" height="7" fill="#8c7f7a" stroke="currentColor" strokeWidth="1.5" />
      {/* Label area */}
      <rect x="6" y="6" width="18" height="12" rx="1" fill="#fffdf6" stroke="currentColor" strokeWidth="1.5" />
      {/* Shutter */}
      <rect x="6" y="24" width="28" height="11" rx="1" fill="#8c7f7a" stroke="currentColor" strokeWidth="1.5" />
      {/* Shutter slot */}
      <rect x="14" y="26" width="12" height="7" rx="1" fill="#3b3030" />
    </svg>
  );
}

export function TodayIcon() {
  const cols = [7, 15, 23, 31];
  const rows = [20, 27, 34];
  const colors = [
    '#c9b6ec', '#f7bfd0', '#fbe3a1', '#bfe3d0',
    '#bfe1ea', '#c9b6ec', '#f7bfd0', '#fbe3a1',
    '#bfe3d0', '#bfe1ea', '#c9b6ec', '#f7bfd0',
  ];
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
      {/* Body */}
      <rect x="3" y="4" width="34" height="33" rx="2" fill="#fffdf6" stroke="currentColor" strokeWidth="2" />
      {/* Header band */}
      <rect x="3" y="4" width="34" height="13" rx="2" fill="#f7bfd0" stroke="currentColor" strokeWidth="2" />
      {/* Fill header bottom corners */}
      <rect x="3" y="12" width="34" height="5" fill="#f7bfd0" />
      {/* Day grid */}
      {rows.flatMap((y, ri) =>
        cols.map((x, ci) => (
          <rect
            key={`${ri}-${ci}`}
            x={x} y={y} width="5" height="5"
            rx="1"
            fill={colors[ri * 4 + ci]}
          />
        ))
      )}
    </svg>
  );
}

export function MosaicIcon() {
  const cells = [
    { x: 5,  y: 5,  fill: '#f7bfd0' },
    { x: 15, y: 5,  fill: '#c9b6ec' },
    { x: 25, y: 5,  fill: '#bfe3d0' },
    { x: 5,  y: 15, fill: '#fbe3a1' },
    { x: 15, y: 15, fill: '#bfe1ea' },
    { x: 25, y: 15, fill: '#f7bfd0' },
    { x: 5,  y: 25, fill: '#bfe3d0' },
    { x: 15, y: 25, fill: '#c9b6ec' },
    { x: 25, y: 25, fill: '#fbe3a1' },
  ];
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
      <rect x="2" y="2" width="36" height="36" rx="3" fill="#fffdf6" stroke="currentColor" strokeWidth="2" />
      {cells.map(({ x, y, fill }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="9" height="9" rx="1" fill={fill} />
      ))}
    </svg>
  );
}

export function LibraryIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
      {/* Back file */}
      <rect x="12" y="4" width="22" height="28" rx="2" fill="#fbe3a1" stroke="currentColor" strokeWidth="1.5" />
      {/* Mid file */}
      <rect x="8" y="8" width="22" height="28" rx="2" fill="#bfe3d0" stroke="currentColor" strokeWidth="1.5" />
      {/* Front file */}
      <rect x="4" y="12" width="22" height="26" rx="2" fill="#fffdf6" stroke="currentColor" strokeWidth="2" />
      {/* Content lines on front file */}
      <rect x="8" y="20" width="14" height="2" rx="1" fill="currentColor" opacity="0.3" />
      <rect x="8" y="25" width="10" height="2" rx="1" fill="currentColor" opacity="0.3" />
      <rect x="8" y="30" width="12" height="2" rx="1" fill="currentColor" opacity="0.3" />
    </svg>
  );
}

export function SettingsIcon() {
  const sliders = [
    { y: 10, knob: 14 },
    { y: 20, knob: 24 },
    { y: 30, knob: 10 },
  ];
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
      {sliders.map(({ y, knob }) => (
        <g key={y}>
          {/* Track */}
          <rect x="4" y={y + 1} width="32" height="3" rx="1.5" fill="currentColor" opacity="0.25" />
          {/* Knob */}
          <circle cx={knob} cy={y + 2.5} r="5.5" fill="#fffdf6" stroke="currentColor" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}

export function TrashIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
      {/* Handle */}
      <rect x="15" y="2" width="10" height="5" rx="2" fill="#fffdf6" stroke="currentColor" strokeWidth="1.5" />
      {/* Lid */}
      <rect x="5" y="8" width="30" height="4" rx="1" fill="#fffdf6" stroke="currentColor" strokeWidth="2" />
      {/* Body */}
      <rect x="8" y="13" width="24" height="24" rx="2" fill="#fffdf6" stroke="currentColor" strokeWidth="2" />
      {/* Vertical lines */}
      <rect x="14" y="17" width="2" height="16" rx="1" fill="currentColor" opacity="0.3" />
      <rect x="19" y="17" width="2" height="16" rx="1" fill="currentColor" opacity="0.3" />
      <rect x="24" y="17" width="2" height="16" rx="1" fill="currentColor" opacity="0.3" />
    </svg>
  );
}

export function NewDiskIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
      {/* Plus sign */}
      <rect x="18" y="8" width="4" height="24" rx="2" fill="currentColor" opacity="0.4" />
      <rect x="8" y="18" width="24" height="4" rx="2" fill="currentColor" opacity="0.4" />
    </svg>
  );
}
