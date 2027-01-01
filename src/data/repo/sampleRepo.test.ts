import { clearDb, sleepTracker } from '../../test/data';
import { db } from '../db';
import { generateSampleYear, SAMPLE_PRESET_IDS } from '../seed';
import { getEntry, listEntriesForYear, saveEntry } from './entryRepo';
import { createJournal, listJournals } from './journalRepo';
import { clearSampleData, loadSampleYear } from './sampleRepo';
import { createTracker, listTrackers } from './trackerRepo';

beforeEach(clearDb);

afterEach(() => {
  vi.useRealTimers();
});

test('loads a sample journal with its trackers and entries', async () => {
  const journal = await loadSampleYear(2026);
  expect(journal).toMatchObject({ name: 'Sample 2026', isSample: true });

  const trackers = await listTrackers(journal.id);
  expect(trackers.map((t) => t.presetId)).toEqual([...SAMPLE_PRESET_IDS]);
  expect(await db.entries.count()).toBe(generateSampleYear(2026).length);
  expect(
    (await listEntriesForYear(trackers[0].id, 2026)).length
  ).toBeGreaterThan(300);
});

test('uses the last full year by default', async () => {
  vi.useFakeTimers({ now: new Date(2027, 0, 1, 12), toFake: ['Date'] });
  expect((await loadSampleYear()).year).toBe(2026);
});

test('loading again replaces the old sample', async () => {
  await loadSampleYear(2026);
  const count = await db.entries.count();
  await loadSampleYear(2026);
  expect(await listJournals()).toHaveLength(1);
  expect(await db.trackers.count()).toBe(SAMPLE_PRESET_IDS.length);
  expect(await db.entries.count()).toBe(count);
});

test('clearing the sample keeps a real journal for the same year', async () => {
  const mine = await createJournal({ year: 2026 });
  const tracker = await createTracker(sleepTracker(mine.id));
  const date = '2026-01-01';
  const entry = await saveEntry({
    trackerId: tracker.id,
    date,
    levelId: 'low',
  });

  await loadSampleYear(2026);
  await clearSampleData();

  expect(await listJournals()).toEqual([mine]);
  expect(await db.trackers.toArray()).toEqual([tracker]);
  expect(await db.entries.count()).toBe(1);
  expect(await getEntry(tracker.id, date)).toEqual(entry);
});
