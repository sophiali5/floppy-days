import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { FloppyDaysDB } from './db';
import type { Entry, Tracker } from './types';

let db: FloppyDaysDB;

beforeEach(async () => {
  db = new FloppyDaysDB('floppy-days-test');
  await db.open();
});

// Delete after each test so no data leaks into the next one.
afterEach(async () => {
  await db.delete();
});

function makeEntry(trackerId: string, date: string, levelId = 'low'): Entry {
  return { id: `${trackerId}:${date}`, trackerId, date, levelId, updatedAt: 0 };
}

describe('FloppyDaysDB', () => {
  it('creates every table', () => {
    expect(db.tables.map((table) => table.name).sort()).toEqual([
      'entries',
      'journals',
      'reminderLogs',
      'reminders',
      'settings',
      'trackers',
    ]);
  });

  it('stores a tracker with its levels, including unindexed fields', async () => {
    const tracker: Tracker = {
      id: 'sleep',
      journalId: 'journal-1',
      name: 'Sleep',
      icon: 'moon',
      kind: 'scale',
      unit: 'hours',
      levels: [{ id: 'low', label: '<3', color: '#B5485D', max: 3 }],
      order: 0,
      archived: false,
      createdAt: 0,
    };
    await db.trackers.add(tracker);

    expect(await db.trackers.get('sleep')).toEqual(tracker);
  });

  it('finds one tracker’s entries within a date range', async () => {
    await db.entries.bulkAdd([
      makeEntry('sleep', '2025-12-31'),
      makeEntry('sleep', '2026-12-31'),
      makeEntry('sleep', '2026-01-01'),
      makeEntry('sleep', '2027-01-01'),
      makeEntry('water', '2026-06-15'),
    ]);

    const entries = await db.entries
      .where('[trackerId+date]')
      .between(['sleep', '2026-01-01'], ['sleep', '2026-12-31'], true, true)
      .toArray();

    expect(entries.map((entry) => entry.id)).toEqual([
      'sleep:2026-01-01',
      'sleep:2026-12-31',
    ]);
  });

  it('replaces the entry when the same tracker and day is saved again', async () => {
    await db.entries.put(makeEntry('sleep', '2026-01-01', 'low'));
    await db.entries.put(makeEntry('sleep', '2026-01-01', 'high'));

    expect(await db.entries.count()).toBe(1);
    expect((await db.entries.get('sleep:2026-01-01'))?.levelId).toBe('high');
  });
});
