import { type ReactNode } from 'react';

interface WindowProps {
  title: string;
  /** Title bar background colour. Defaults to var(--accent-1). */
  accentColor?: string;
  /** Providing this renders the close button; omitting it hides it. */
  onClose?: () => void;
  /** Optional status bar rendered below the body. */
  statusBar?: ReactNode;
  children: ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

export function Window({
  title,
  accentColor,
  onClose,
  statusBar,
  children,
  style,
  className,
}: WindowProps) {
  return (
    <div
      className={className}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        border: 'var(--border)',
        boxShadow: 'var(--shadow)',
        borderRadius: 'var(--radius)',
        background: 'var(--surface)',
        ...style,
      }}
    >
      <TitleBar accentColor={accentColor} title={title} onClose={onClose} />

      <div style={{ flex: 1 }}>{children}</div>

      {statusBar != null && (
        <div
          style={{
            borderTop: 'var(--border)',
            padding: '0.25rem 0.75rem',
            fontFamily: 'var(--font-body)',
            fontSize: '12px',
            color: 'var(--muted)',
          }}
        >
          {statusBar}
        </div>
      )}
    </div>
  );
}

function TitleBar({
  accentColor,
  title,
  onClose,
}: {
  accentColor?: string;
  title: string;
  onClose?: () => void;
}) {
  return (
    <div
      style={{
        background: accentColor ?? 'var(--accent-1)',
        borderBottom: 'var(--border)',
        // Radius only on top corners, inset by border width so it sits flush.
        borderRadius: 'calc(var(--radius) - 2px) calc(var(--radius) - 2px) 0 0',
        display: 'flex',
        alignItems: 'center',
        padding: '0 0.5rem',
        height: '32px',
        gap: '0.375rem',
      }}
    >
      {/* Traffic-light dots -- red is the close button when onClose is provided */}
      <span style={{ display: 'flex', gap: '0.375rem', flexShrink: 0 }}>
        {onClose != null ? (
          <button
            onClick={onClose}
            aria-label="Close window"
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: 'var(--accent-2)',
              border: '1.5px solid var(--ink)',
              cursor: 'pointer',
              padding: 0,
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-pixel)',
              fontSize: '10px',
              lineHeight: 1,
              color: 'var(--ink)',
            }}
          >
            ×
          </button>
        ) : (
          <Dot color="var(--accent-2)" />
        )}
        <Dot color="var(--accent-3)" />
        <Dot color="var(--accent-4)" />
      </span>

      <span
        style={{
          flex: 1,
          textAlign: 'center',
          fontFamily: 'var(--font-pixel)',
          fontSize: '14px',
          color: 'var(--ink)',
          userSelect: 'none',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {title}
      </span>

      {/* Spacer mirrors the dots to keep the title visually centred */}
      <span aria-hidden="true" style={{ width: 44, flexShrink: 0 }} />
    </div>
  );
}

function Dot({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: 12,
        height: 12,
        borderRadius: '50%',
        background: color,
        border: '1.5px solid var(--ink)',
        display: 'inline-block',
        flexShrink: 0,
      }}
    />
  );
}
