import { useEffect, useState } from 'react';
import { listEntriesForYear } from '../data/repo/entryRepo';
import { listJournals } from '../data/repo/journalRepo';
import { clearSampleData, loadSampleYear } from '../data/repo/sampleRepo';
import { listTrackers } from '../data/repo/trackerRepo';
import type { Entry, Journal, Tracker } from '../data/types';
import { Window } from '../desktop/Window';

interface SavedJournal {
  journal: Journal;
  trackers: { tracker: Tracker; entries: Entry[] }[];
}

async function readAll(): Promise<SavedJournal[]> {
  return Promise.all(
    (await listJournals()).map(async (journal) => ({
      journal,
      trackers: await Promise.all(
        (await listTrackers(journal.id)).map(async (tracker) => ({
          tracker,
          entries: await listEntriesForYear(tracker.id, journal.year),
        }))
      ),
    }))
  );
}

/** Dev-only view of what is saved in this browser, for /dev/ui. */
export function DataPreview() {
  const [saved, setSaved] = useState<SavedJournal[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    readAll().then(setSaved, (e: unknown) => setError(String(e)));
  }, []);

  async function run(action: () => Promise<unknown>) {
    setBusy(true);
    setError('');
    try {
      await action();
      setSaved(await readAll());
    } catch (e) {
      setError(String(e));
    } finally {
      setBusy(false);
    }
  }

  const actions: [string, () => Promise<unknown>][] = [
    ['Load sample year', () => loadSampleYear()],
    ['Clear sample data', clearSampleData],
  ];

  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        {actions.map(([label, action]) => (
          <button
            key={label}
            disabled={busy}
            onClick={() => void run(action)}
            style={{
              background: 'var(--accent-4)',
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
            {label}
          </button>
        ))}
      </div>

      <p role="status" style={{ margin: '1rem 0', color: 'var(--ink)' }}>
        {error || `${saved.length} saved journal(s) in this browser`}
      </p>

      {saved.map(({ journal, trackers }) => (
        <div key={journal.id} style={{ marginBottom: '1.5rem' }}>
          <h3
            style={{
              fontFamily: 'var(--font-pixel)',
              fontSize: '16px',
              color: 'var(--ink)',
              margin: '0 0 0.75rem',
            }}
          >
            {journal.name}
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
            {trackers.map(({ tracker, entries }) => (
              <Window
                key={tracker.id}
                title={tracker.name}
                statusBar={`${entries.length} days saved`}
              >
                <YearGrid
                  year={journal.year}
                  tracker={tracker}
                  entries={entries}
                />
              </Window>
            ))}
          </div>
          <details style={{ marginTop: '1rem', color: 'var(--ink)' }}>
            <summary style={{ cursor: 'pointer' }}>Raw data</summary>
            <pre style={{ fontSize: '12px', maxHeight: 300, overflow: 'auto' }}>
              {JSON.stringify({ journal, trackers }, null, 2)}
            </pre>
          </details>
        </div>
      ))}
    </>
  );
}

/** A tiny, view-only year: months across, days down. */
function YearGrid({
  year,
  tracker,
  entries,
}: {
  year: number;
  tracker: Tracker;
  entries: Entry[];
}) {
  const colours = new Map(tracker.levels.map((l) => [l.id, l.color]));
  const byDate = new Map(entries.map((e) => [e.date, e.levelId]));
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div
      role="img"
      aria-label={`${tracker.name} in ${year}, ${entries.length} days saved`}
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 11px)',
        gridAutoRows: '11px',
        gap: 1,
        padding: '0.75rem',
      }}
    >
      {Array.from({ length: 31 * 12 }, (_, i) => {
        const date = `${year}-${pad((i % 12) + 1)}-${pad(Math.floor(i / 12) + 1)}`;
        const levelId = byDate.get(date);
        return (
          <span
            key={date}
            style={{ background: levelId && colours.get(levelId) }}
          />
        );
      })}
    </div>
  );
}
