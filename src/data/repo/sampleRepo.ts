import { today } from '../../lib/dates';
import { db } from '../db';
import {
  generateSampleYear,
  getSamplePreset,
  SAMPLE_PRESET_IDS,
} from '../seed';
import { presetToTracker } from '../presets';
import type { Entry, Journal } from '../types';
import { entryId } from './entryRepo';
import { createJournal } from './journalRepo';
import { createTracker } from './trackerRepo';

/** The current year would be mostly in the future, so use the last full one. */
function lastFullYear(): number {
  return Number(today().slice(0, 4)) - 1;
}

/** Adds the sample journal, replacing any sample that is already loaded. */
export async function loadSampleYear(year = lastFullYear()): Promise<Journal> {
  const sample = generateSampleYear(year);

  // One transaction, so a failure can't leave half a sample behind.
  return db.transaction(
    'rw',
    db.journals,
    db.trackers,
    db.entries,
    async () => {
      await clearSampleData();

      const journal = await createJournal({
        year,
        name: `Sample ${year}`,
        isSample: true,
      });

      const trackerIds = new Map<string, string>();
      for (const presetId of SAMPLE_PRESET_IDS) {
        const preset = getSamplePreset(presetId);
        const tracker = await createTracker(
          presetToTracker(preset, journal.id)
        );
        trackerIds.set(presetId, tracker.id);
      }

      const updatedAt = Date.now();
      const entries = sample.map(({ presetId, ...rest }): Entry => {
        const trackerId = trackerIds.get(presetId)!;
        return {
          ...rest,
          id: entryId(trackerId, rest.date),
          trackerId,
          updatedAt,
        };
      });
      // Saved together: about 2,000 separate saveEntry calls would be slow.
      await db.entries.bulkAdd(entries);

      return journal;
    }
  );
}

/** Removes sample journals with their trackers and entries, and nothing else. */
export function clearSampleData(): Promise<void> {
  return db.transaction(
    'rw',
    db.journals,
    db.trackers,
    db.entries,
    async () => {
      const journalIds = await db.journals
        .filter((journal) => journal.isSample === true)
        .primaryKeys();
      const trackerIds = await db.trackers
        .where('journalId')
        .anyOf(journalIds)
        .primaryKeys();

      await db.entries.where('trackerId').anyOf(trackerIds).delete();
      await db.trackers.bulkDelete(trackerIds);
      await db.journals.bulkDelete(journalIds);
    }
  );
}
