/** 'YYYY-MM-DD' in the user's local timezone. Never build one with toISOString(), which uses UTC. */
export type ISODate = string;

/** One year of tracking, shown in the UI as a floppy disk. */
export interface Journal {
  id: string;
  year: number;
  name: string;
  /** True only for demo data, so "Clear sample data" can find it. */
  isSample?: boolean;
  createdAt: number;
}

/**
 * scale: ordered levels, optionally resolved from a number (sleep hours)
 * category: unordered labels (mood)
 * check: done / not done (meds)
 */
export type TrackerKind = 'scale' | 'category' | 'check';

export interface Level {
  id: string;
  label: string;
  /** Hex colour. Only levels hold colours; entries point to a level by ID. */
  color: string;
  /** Inclusive lower bound, for numeric scales. */
  min?: number;
  /** Exclusive upper bound. Undefined means no upper bound. */
  max?: number;
}

export interface Tracker {
  id: string;
  journalId: string;
  name: string;
  icon: string;
  kind: TrackerKind;
  unit?: string;
  /** Ordered; drives the legend and colours. */
  levels: Level[];
  /** Position on the disk and mosaic. */
  order: number;
  presetId?: string;
  /** Archived trackers live in the Trash and can be restored. */
  archived: boolean;
  createdAt: number;
}

export interface Entry {
  /** `${trackerId}:${date}`, so each tracker has at most one entry per day. */
  id: string;
  trackerId: string;
  date: ISODate;
  levelId: string;
  /** Raw number if one was entered, e.g. 7.5 hours. */
  value?: number;
  note?: string;
  updatedAt: number;
}

export interface Reminder {
  id: string;
  title: string;
  /** 'HH:MM' local time. Undefined means all day. */
  time?: string;
  /** Days of the week, 0-6, where Sunday is 0. */
  days: number[];
  linkedTrackerId?: string;
  /** Level applied to the linked tracker when ticked. */
  linkedLevelId?: string;
  /** Amount added per tap, for count check-ins. */
  countStep?: number;
  enabled: boolean;
  order: number;
}

export interface ReminderLog {
  /** `${reminderId}:${date}` */
  id: string;
  reminderId: string;
  date: ISODate;
  /** 1 for a simple tick. */
  count: number;
  updatedAt: number;
}

export type ThemeName = 'cream-soda' | 'mint-os';

export interface Settings {
  /** Fixed ID, because there is only ever one settings record. */
  id: 'settings';
  theme: ThemeName;
  soundOn: boolean;
  reducedMotion: 'system' | 'on' | 'off';
  demoMode: boolean;
}
