import { useState } from 'react';
import { Window } from '../desktop/Window';
import { ReplaceEntryDialog } from '../features/painter/ReplaceEntryDialog';
import { DataPreview } from './DataPreview';
import { PresetPalettes } from './PresetPalettes';

const VARIANTS: Array<{ label: string; accent: string }> = [
  { label: 'accent-1 (lilac)', accent: 'var(--accent-1)' },
  { label: 'accent-2 (pink)', accent: 'var(--accent-2)' },
  { label: 'accent-3 (butter)', accent: 'var(--accent-3)' },
  { label: 'accent-4 (mint)', accent: 'var(--accent-4)' },
  { label: 'accent-5 (sky)', accent: 'var(--accent-5)' },
];

export function DevUI() {
  const [theme, setTheme] = useState<'cream-soda' | 'mint-os'>('cream-soda');
  const [closedIds, setClosedIds] = useState<Set<string>>(new Set());

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogResult, setDialogResult] = useState('');

  function closeDialog(result: string) {
    setDialogOpen(false);
    setDialogResult(result);
  }

  function toggleTheme() {
    const next = theme === 'cream-soda' ? 'mint-os' : 'cream-soda';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
  }

  function reopen(id: string) {
    setClosedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }

  return (
    <div
      style={{
        background: 'var(--bg)',
        minHeight: '100vh',
        padding: '2rem',
        fontFamily: 'var(--font-body)',
      }}
    >
      {/* Header */}
      <div
        style={{
          marginBottom: '2rem',
          display: 'flex',
          alignItems: 'baseline',
          gap: '1rem',
        }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: '20px',
            color: 'var(--ink)',
            margin: 0,
          }}
        >
          /dev/ui
        </h1>
        <span style={{ color: 'var(--muted)', fontSize: '13px' }}>
          Window component
        </span>
        <button
          onClick={toggleTheme}
          style={{
            marginLeft: 'auto',
            background: 'var(--accent-3)',
            border: 'var(--border)',
            boxShadow: 'var(--shadow)',
            borderRadius: 'var(--radius)',
            padding: '0.25rem 0.75rem',
            fontFamily: 'var(--font-pixel)',
            fontSize: '13px',
            color: 'var(--ink)',
            cursor: 'pointer',
          }}
        >
          Theme: {theme}
        </button>
      </div>

      {/* Accent colour variants */}
      <Section title="Accent colours">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1.5rem',
            alignItems: 'flex-start',
          }}
        >
          {VARIANTS.map(({ label, accent }) => (
            <Window
              key={label}
              title={label}
              accentColor={accent}
              style={{ width: 200 }}
            >
              <div
                style={{
                  padding: '1rem',
                  fontSize: '13px',
                  color: 'var(--muted)',
                }}
              >
                Window body
              </div>
            </Window>
          ))}
        </div>
      </Section>

      {/* Close button */}
      <Section title="Close button">
        <div
          style={{
            display: 'flex',
            gap: '1.5rem',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
          }}
        >
          {closedIds.has('closeable') ? (
            <button onClick={() => reopen('closeable')} style={reopenStyle}>
              Reopen
            </button>
          ) : (
            <Window
              title="Closeable.exe"
              onClose={() => setClosedIds((s) => new Set(s).add('closeable'))}
              style={{ width: 220 }}
            >
              <div
                style={{
                  padding: '1rem',
                  fontSize: '13px',
                  color: 'var(--muted)',
                }}
              >
                Click × to close
              </div>
            </Window>
          )}

          <Window title="No close button" style={{ width: 220 }}>
            <div
              style={{
                padding: '1rem',
                fontSize: '13px',
                color: 'var(--muted)',
              }}
            >
              No onClose prop
            </div>
          </Window>
        </div>
      </Section>

      {/* Status bar */}
      <Section title="Status bar">
        <Window
          title="2026.flp"
          statusBar="6 files · 362 of 365 days saved"
          onClose={() => {}}
          style={{ width: 320 }}
        >
          <div
            style={{ padding: '1rem', fontSize: '13px', color: 'var(--muted)' }}
          >
            Window with a status bar footer
          </div>
        </Window>
      </Section>

      {/* Preset palettes */}
      <Section title="Preset palettes">
        <PresetPalettes />
      </Section>

      {/* Saved data */}
      <Section title="Saved data">
        <DataPreview />
      </Section>

      {/* Replace entry prompt */}
      <Section title="Replace entry prompt">
        <button onClick={() => setDialogOpen(true)} style={reopenStyle}>
          Save over a note
        </button>
        <p role="status" style={{ marginTop: '1rem', color: 'var(--ink)' }}>
          {dialogResult}
        </p>
        {dialogOpen && (
          <ReplaceEntryDialog
            onConfirm={() => closeDialog('OK: entry would be replaced')}
            onCancel={() => closeDialog('X: old entry and note kept')}
          />
        )}
      </Section>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section style={{ marginBottom: '2.5rem' }}>
      <h2
        style={{
          fontFamily: 'var(--font-pixel)',
          fontSize: '14px',
          color: 'var(--muted)',
          marginBottom: '1rem',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

const reopenStyle: React.CSSProperties = {
  background: 'var(--accent-4)',
  border: 'var(--border)',
  boxShadow: 'var(--shadow)',
  borderRadius: 'var(--radius)',
  padding: '0.5rem 1rem',
  fontFamily: 'var(--font-pixel)',
  fontSize: '13px',
  color: 'var(--ink)',
  cursor: 'pointer',
};
