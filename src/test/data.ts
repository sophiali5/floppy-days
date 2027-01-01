import { db } from '../data/db';
import type { NewTracker } from '../data/repo/trackerRepo';

/** Empties every table. Call before each test that uses the shared database. */
export async function clearDb(): Promise<void> {
  await Promise.all(db.tables.map((table) => table.clear()));
}

export function sleepTracker(
  journalId: string,
  overrides: Partial<NewTracker> = {}
): NewTracker {
  return {
    journalId,
    name: 'Sleep',
    icon: 'moon',
    kind: 'scale',
    levels: [
      { id: 'low', label: 'Under 7 hrs', color: '#9B7FD1', max: 7 },
      { id: 'high', label: '7+ hrs', color: '#6C9BD2', min: 7 },
    ],
    ...overrides,
  };
}
