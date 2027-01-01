import { useEffect, useState } from 'react';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function formatClock(date: Date): string {
  const day = DAYS[date.getDay()];
  const month = MONTHS[date.getMonth()];
  const d = date.getDate();
  const h = date.getHours();
  const m = date.getMinutes().toString().padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${day}, ${month} ${d} · ${h12}:${m} ${ampm}`;
}

const NAV_ITEMS = ['File', 'Edit', 'View', 'Help'];

export function Menubar() {
  const [clock, setClock] = useState(() => formatClock(new Date()));

  useEffect(() => {
    const id = setInterval(() => setClock(formatClock(new Date())), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      role="menubar"
      aria-label="Application menu"
      style={{
        height: 28,
        background: 'var(--surface)',
        borderBottom: 'var(--border)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 12px',
        gap: 16,
        flexShrink: 0,
        userSelect: 'none',
      }}
    >
      {/* App logo + name */}
      <span
        style={{
          fontFamily: 'var(--font-pixel)',
          fontSize: '13px',
          fontWeight: 'bold',
          color: 'var(--ink)',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <LogoIcon />
        Floppy Days
      </span>

      {/* Nav items */}
      <nav style={{ display: 'flex', gap: 12 }}>
        {NAV_ITEMS.map((item) => (
          <button
            key={item}
            style={{
              background: 'none',
              border: 'none',
              fontFamily: 'var(--font-pixel)',
              fontSize: '12px',
              color: 'var(--ink)',
              cursor: 'pointer',
              padding: '0 4px',
            }}
          >
            {item}
          </button>
        ))}
      </nav>

      {/* Clock -- pushes to the right */}
      <span
        aria-live="polite"
        aria-label={`Current time: ${clock}`}
        style={{
          marginLeft: 'auto',
          fontFamily: 'var(--font-pixel)',
          fontSize: '12px',
          color: 'var(--ink)',
        }}
      >
        {clock}
      </span>
    </div>
  );
}

function LogoIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="14"
        height="14"
        rx="2"
        fill="#c9b6ec"
        stroke="#3b3030"
        strokeWidth="1.5"
      />
      <rect
        x="10"
        y="1"
        width="4"
        height="6"
        fill="#8c7f7a"
        stroke="#3b3030"
        strokeWidth="1"
      />
      <rect x="11" y="2" width="2" height="4" fill="#3b3030" />
      <rect
        x="2"
        y="3"
        width="7"
        height="5"
        rx="0.5"
        fill="#fffdf6"
        stroke="#3b3030"
        strokeWidth="1"
      />
      <rect
        x="2"
        y="10"
        width="12"
        height="4"
        rx="0.5"
        fill="#8c7f7a"
        stroke="#3b3030"
        strokeWidth="1"
      />
      <rect x="5" y="11" width="6" height="2" fill="#3b3030" />
    </svg>
  );
}
