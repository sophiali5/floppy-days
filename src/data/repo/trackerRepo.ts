import { nanoid } from 'nanoid';
import { db } from '../db';
import type { Tracker } from '../types';

/** What the caller provides; the repo fills in the rest. */
export type NewTracker = Omit<
  Tracker,
  'id' | 'order' | 'archived' | 'createdAt'
>;

/** Adds a tracker after the journal's existing ones. */
export async function createTracker(input: NewTracker): Promise<Tracker> {
  const name = input.name.trim();
  if (!name) throw new Error('A tracker needs a name');
  if (input.levels.length === 0) {
    throw new Error('A tracker needs at least one level');
  }
  // Entries point to levels by ID, so a duplicate would be ambiguous.
  if (new Set(input.levels.map((l) => l.id)).size !== input.levels.length) {
    throw new Error('Level IDs must be unique within a tracker');
  }

  // One transaction, so two quick adds can't both read the same last position.
  return db.transaction('rw', db.journals, db.trackers, async () => {
    if (!(await db.journals.get(input.journalId))) {
      throw new Error(`Journal not found: ${input.journalId}`);
    }

    // Includes archived trackers, so a restored one keeps its own position.
    const siblings = await db.trackers
      .where('journalId')
      .equals(input.journalId)
      .toArray();

    const tracker: Tracker = {
      ...input,
      name,
      id: nanoid(),
      order: Math.max(-1, ...siblings.map((t) => t.order)) + 1,
      archived: false,
      createdAt: Date.now(),
    };
    await db.trackers.add(tracker);
    return tracker;
  });
}

export function getTracker(id: string): Promise<Tracker | undefined> {
  return db.trackers.get(id);
}

/** A journal's trackers in display order, without archived ones. */
export function listTrackers(journalId: string): Promise<Tracker[]> {
  return db.trackers
    .where('journalId')
    .equals(journalId)
    .filter((tracker) => !tracker.archived)
    .sortBy('order');
}
