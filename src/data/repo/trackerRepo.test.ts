import { clearDb, sleepTracker } from '../../test/data';
import { db } from '../db';
import { createJournal } from './journalRepo';
import { createTracker, getTracker, listTrackers } from './trackerRepo';

let journalId: string;

beforeEach(async () => {
  await clearDb();
  journalId = (await createJournal({ year: 2026 })).id;
});

test('creates a tracker that can be read back', async () => {
  const tracker = await createTracker(sleepTracker(journalId));
  expect(tracker).toMatchObject({ name: 'Sleep', order: 0, archived: false });
  expect(await getTracker(tracker.id)).toEqual(tracker);
});

test('gives each tracker its own position, even when added at once', async () => {
  await Promise.all(
    ['Sleep', 'Water', 'Mood'].map((name) =>
      createTracker(sleepTracker(journalId, { name }))
    )
  );
  const orders = (await listTrackers(journalId)).map((t) => t.order);
  expect(orders).toEqual([0, 1, 2]);
});

test('lists only this journal’s active trackers, in display order', async () => {
  const other = await createJournal({ year: 2027 });
  await createTracker(sleepTracker(other.id, { name: 'Other year' }));
  const a = await createTracker(sleepTracker(journalId, { name: 'A' }));
  const b = await createTracker(sleepTracker(journalId, { name: 'B' }));
  await createTracker(sleepTracker(journalId, { name: 'C' }));
  await db.trackers.update(a.id, { order: 5 });
  await db.trackers.update(b.id, { archived: true });

  const names = (await listTrackers(journalId)).map((t) => t.name);
  expect(names).toEqual(['C', 'A']);
});

test('does not reuse an archived tracker’s position', async () => {
  const first = await createTracker(sleepTracker(journalId));
  await db.trackers.update(first.id, { archived: true });
  expect((await createTracker(sleepTracker(journalId))).order).toBe(1);
});

test('rejects invalid trackers', async () => {
  const level = { id: 'same', label: 'Level', color: '#9B7FD1' };
  await expect(createTracker(sleepTracker('missing'))).rejects.toThrow(
    'Journal not found'
  );
  await expect(
    createTracker(sleepTracker(journalId, { name: '  ' }))
  ).rejects.toThrow('needs a name');
  await expect(
    createTracker(sleepTracker(journalId, { levels: [] }))
  ).rejects.toThrow('at least one level');
  await expect(
    createTracker(sleepTracker(journalId, { levels: [level, level] }))
  ).rejects.toThrow('must be unique');
  expect(await db.trackers.count()).toBe(0);
});
