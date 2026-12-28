import { useState } from 'react';

const ACCENTS = ['--accent-1', '--accent-2', '--accent-3', '--accent-4', '--accent-5'] as const;

function App() {
  const [theme, setTheme] = useState<'cream-soda' | 'mint-os'>('cream-soda');

  function toggleTheme() {
    const next = theme === 'cream-soda' ? 'mint-os' : 'cream-soda';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
  }

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '2rem', fontFamily: 'var(--font-body)' }}>
      <div
        style={{
          background: 'var(--surface)',
          border: 'var(--border)',
          boxShadow: 'var(--shadow)',
          borderRadius: 'var(--radius)',
          maxWidth: '480px',
          margin: '0 auto',
        }}
      >
        {/* Title bar */}
        <div
          style={{
            background: 'var(--accent-1)',
            borderBottom: 'var(--border)',
            borderRadius: 'var(--radius) var(--radius) 0 0',
            padding: '0.5rem 0.75rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <Dot color="var(--accent-2)" />
          <Dot color="var(--accent-3)" />
          <Dot color="var(--accent-4)" />
          <span
            style={{
              flex: 1,
              textAlign: 'center',
              fontFamily: 'var(--font-pixel)',
              fontSize: '14px',
              color: 'var(--ink)',
            }}
          >
            Floppy Days
          </span>
          {/* spacer to visually balance the dots */}
          <span style={{ width: 44 }} />
        </div>

        {/* Body */}
        <div style={{ padding: '1.5rem' }}>
          <h1
            style={{
              fontFamily: 'var(--font-pixel)',
              fontSize: '20px',
              color: 'var(--ink)',
              marginBottom: '0.25rem',
            }}
          >
            Hello Floppy Days
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '1.5rem' }}>
            Every year is a fresh floppy disk.
          </p>

          {/* Accent swatches */}
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
            {ACCENTS.map((v) => (
              <span
                key={v}
                title={v}
                style={{
                  width: 32,
                  height: 32,
                  background: `var(${v})`,
                  border: 'var(--border)',
                  borderRadius: '4px',
                  display: 'inline-block',
                }}
              />
            ))}
          </div>

          <button
            onClick={toggleTheme}
            style={{
              background: 'var(--accent-3)',
              border: 'var(--border)',
              boxShadow: 'var(--shadow)',
              borderRadius: 'var(--radius)',
              padding: '0.5rem 1rem',
              fontFamily: 'var(--font-pixel)',
              fontSize: '14px',
              color: 'var(--ink)',
              cursor: 'pointer',
            }}
          >
            Switch to {theme === 'cream-soda' ? 'mint-os' : 'cream-soda'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Dot({ color }: { color: string }) {
  return (
    <span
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

export default App;
