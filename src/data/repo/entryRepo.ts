import { db } from '../db';
import { isISODate } from '../../lib/dates';
import type { Entry, ISODate } from '../types';

/** What the caller provides; the repo fills in the rest. */
export type NewEntry = Omit<Entry, 'id' | 'updatedAt'>;

/** One ID per tracker per day, so saving a day again replaces it. */
export function entryId(trackerId: string, date: ISODate): string {
  return `${trackerId}:${date}`;
}

/**
 * Saves a tracker's entry for a day, replacing any existing one completely: a
 * note that isn't passed in again is lost. Ask the user before calling this if
 * the existing entry has a note (see ReplaceEntryDialog).
 */
export async function saveEntry(input: NewEntry): Promise<Entry> {
  if (!isISODate(input.date)) {
    throw new Error(`Not a real YYYY-MM-DD date: ${input.date}`);
  }

  // One transaction, so the tracker can't change between the check and the save.
  return db.transaction('rw', db.trackers, db.entries, async () => {
    const tracker = await db.trackers.get(input.trackerId);
    if (!tracker) throw new Error(`Tracker not found: ${input.trackerId}`);
    if (!tracker.levels.some((level) => level.id === input.levelId)) {
      throw new Error(`Level ${input.levelId} is not in ${tracker.name}`);
    }

    const entry: Entry = {
      ...input,
      id: entryId(input.trackerId, input.date),
      // A blank note counts as no note, so it never triggers the prompt.
      note: input.note?.trim() || undefined,
      updatedAt: Date.now(),
    };
    await db.entries.put(entry);
    return entry;
  });
}

export function getEntry(
  trackerId: string,
  date: ISODate
): Promise<Entry | undefined> {
  return db.entries.get(entryId(trackerId, date));
}

/** One tracker's entries for a year, in date order. */
export function listEntriesForYear(
  trackerId: string,
  year: number
): Promise<Entry[]> {
  return db.entries
    .where('[trackerId+date]')
    .between(
      [trackerId, `${year}-01-01`],
      [trackerId, `${year}-12-31`],
      true,
      true
    )
    .toArray();
}

/** Makes a day blank again. Does nothing if it already is. */
export function clearEntry(trackerId: string, date: ISODate): Promise<void> {
  return db.entries.delete(entryId(trackerId, date));
}
