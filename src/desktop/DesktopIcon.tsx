import { type ReactNode, useState } from 'react';

interface DesktopIconProps {
  label: string;
  icon: ReactNode;
  /** Dashed border variant used for the "New disk" placeholder. */
  variant?: 'default' | 'dashed';
  onClick?: () => void;
}

export function DesktopIcon({
  label,
  icon,
  variant = 'default',
  onClick,
}: DesktopIconProps) {
  const [active, setActive] = useState(false);

  return (
    <button
      onClick={onClick}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      aria-label={label}
      style={{
        background: 'none',
        border: 'none',
        cursor: onClick ? 'pointer' : 'default',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '5px',
        padding: 0,
        outline: 'none',
        color: 'var(--ink)',
      }}
    >
      <span
        style={{
          width: 54,
          height: 54,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border:
            variant === 'dashed'
              ? '2px dashed var(--ink)'
              : active
                ? '2px solid var(--ink)'
                : '2px solid transparent',
          borderRadius: 'var(--radius)',
          background: active ? 'rgba(255,255,255,0.35)' : 'transparent',
          padding: '5px',
          transition: 'background 0.1s',
        }}
      >
        {icon}
      </span>
      <span
        style={{
          fontFamily: 'var(--font-pixel)',
          fontSize: '11px',
          color: 'var(--ink)',
          textAlign: 'center',
          lineHeight: 1.3,
          maxWidth: 70,
          /* Soft text shadow keeps label readable on any wallpaper colour */
          textShadow: '0 1px 2px rgba(255,255,255,0.7)',
        }}
      >
        {label}
      </span>
    </button>
  );
}
