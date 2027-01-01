import Dexie, { type Table } from 'dexie';
import type {
  Entry,
  Journal,
  Reminder,
  ReminderLog,
  Settings,
  Tracker,
} from './types';

export class FloppyDaysDB extends Dexie {
  // `declare` gives TypeScript the types without emitting class fields, which
  // would overwrite the table properties Dexie creates at runtime.
  declare journals: Table<Journal, string>;
  declare trackers: Table<Tracker, string>;
  declare entries: Table<Entry, string>;
  declare reminders: Table<Reminder, string>;
  declare reminderLogs: Table<ReminderLog, string>;
  declare settings: Table<Settings, Settings['id']>;

  // The name is a parameter so tests can use their own database.
  constructor(name = 'floppy-days') {
    super(name);

    // List only the primary key (first) and indexed fields; other fields are
    // still stored. Once released, don't edit this version: add version(2).
    this.version(1).stores({
      journals: 'id, year',
      trackers: 'id, journalId, order',
      // The compound index serves "one tracker, a range of dates" (year grid).
      entries: 'id, trackerId, date, [trackerId+date]',
      reminders: 'id, order',
      reminderLogs: 'id, reminderId, date',
      settings: 'id',
    });
  }
}

export const db = new FloppyDaysDB();
