import { PRESETS, type Preset } from '../data/presets';
import { Window } from '../desktop/Window';

/** Dev-only view for reviewing preset colours on /dev/ui. */
export function PresetPalettes() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '1.5rem',
        alignItems: 'start',
      }}
    >
      {PRESETS.map((preset) => (
        <Window key={preset.id} title={preset.name} style={{ width: '100%' }}>
          <div style={{ padding: '0.875rem' }}>
            <SampleDays levels={preset.levels} />
            <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
              {preset.levels.map((level) => (
                <li
                  key={level.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.625rem',
                    padding: '0.1875rem 0',
                    fontSize: '14px',
                    color: 'var(--ink)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: 24,
                      height: 24,
                      flexShrink: 0,
                      background: level.color,
                      border: '1.5px solid var(--ink)',
                    }}
                  />
                  <span style={{ flex: 1 }}>{level.label}</span>
                  <code style={{ fontSize: '12px' }}>{level.color}</code>
                </li>
              ))}
            </ul>
          </div>
        </Window>
      ))}
    </div>
  );
}

/** Mixed-up days, to show how the colours sit next to each other. */
function SampleDays({ levels }: Pick<Preset, 'levels'>) {
  return (
    <div
      aria-hidden="true"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gap: 2,
        marginBottom: '0.75rem',
      }}
    >
      {Array.from({ length: 48 }, (_, day) => (
        <span
          key={day}
          style={{
            aspectRatio: '1',
            // Looks random, but stays the same on every render.
            background:
              levels[(day * day + day * 3 + (day >> 2)) % levels.length].color,
          }}
        />
      ))}
    </div>
  );
}
