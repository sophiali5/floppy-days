import { clearDb, sleepTracker } from '../../test/data';
import { db } from '../db';
import {
  clearEntry,
  getEntry,
  listEntriesForYear,
  saveEntry,
} from './entryRepo';
import { createJournal } from './journalRepo';
import { createTracker } from './trackerRepo';

const date = '2026-01-01';
let trackerId: string;

beforeEach(async () => {
  await clearDb();
  const journal = await createJournal({ year: 2026 });
  trackerId = (await createTracker(sleepTracker(journal.id))).id;
});

test('saves an entry that can be read back', async () => {
  const entry = await saveEntry({
    trackerId,
    date,
    levelId: 'high',
    value: 7.5,
    note: ' slept well ',
  });
  expect(entry.note).toBe('slept well');
  expect(await getEntry(trackerId, date)).toEqual(entry);
});

test('saving the same day again replaces everything, note included', async () => {
  await saveEntry({
    trackerId,
    date,
    levelId: 'low',
    value: 5,
    note: 'slept badly',
  });
  await saveEntry({ trackerId, date, levelId: 'high' });

  const entry = await getEntry(trackerId, date);
  expect(entry?.levelId).toBe('high');
  expect(entry?.note).toBeUndefined();
  expect(entry?.value).toBeUndefined();
  expect(await db.entries.count()).toBe(1);
});

test('treats a blank note as no note', async () => {
  await saveEntry({ trackerId, date, levelId: 'low', note: '   ' });
  expect((await getEntry(trackerId, date))?.note).toBeUndefined();
});

test('lists one tracker’s entries for one year, in date order', async () => {
  const journal = await createJournal({ year: 2026 });
  const other = await createTracker(sleepTracker(journal.id));
  await saveEntry({ trackerId: other.id, date, levelId: 'low' });
  for (const day of ['2026-12-31', '2025-12-31', '2027-01-01', '2026-01-01']) {
    await saveEntry({ trackerId, date: day, levelId: 'low' });
  }

  const days = (await listEntriesForYear(trackerId, 2026)).map((e) => e.date);
  expect(days).toEqual(['2026-01-01', '2026-12-31']);
});

test('clears a day, and ignores a day that is already blank', async () => {
  await saveEntry({ trackerId, date, levelId: 'low' });
  await clearEntry(trackerId, date);
  expect(await getEntry(trackerId, date)).toBeUndefined();
  await expect(clearEntry(trackerId, date)).resolves.toBeUndefined();
});

test('rejects invalid entries without touching the saved one', async () => {
  const saved = await saveEntry({ trackerId, date, levelId: 'low' });

  await expect(
    saveEntry({ trackerId, date, levelId: 'missing' })
  ).rejects.toThrow('is not in Sleep');
  await expect(
    saveEntry({ trackerId: 'missing', date, levelId: 'low' })
  ).rejects.toThrow('Tracker not found');
  await expect(
    saveEntry({ trackerId, date: '2026-02-30', levelId: 'low' })
  ).rejects.toThrow('Not a real YYYY-MM-DD date');

  expect(await db.entries.toArray()).toEqual([saved]);
});
