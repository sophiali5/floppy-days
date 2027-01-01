import { nanoid } from 'nanoid';
import { db } from '../db';
import type { Journal } from '../types';

export interface NewJournal {
  year: number;
  /** Defaults to "My 2027" for the year 2027. */
  name?: string;
  isSample?: boolean;
}

export async function createJournal({
  year,
  name,
  isSample,
}: NewJournal): Promise<Journal> {
  // Dates are stored as YYYY-MM-DD, so the year must have four digits.
  if (!Number.isInteger(year) || year < 1000 || year > 9999) {
    throw new Error(`Invalid journal year: ${year}`);
  }

  const journal: Journal = {
    id: nanoid(),
    year,
    name: name?.trim() || `My ${year}`,
    // Left off real journals entirely, rather than stored as undefined.
    ...(isSample && { isSample }),
    createdAt: Date.now(),
  };
  await db.journals.add(journal);
  return journal;
}

export function getJournal(id: string): Promise<Journal | undefined> {
  return db.journals.get(id);
}

/** All journals, newest year first. */
export function listJournals(): Promise<Journal[]> {
  return db.journals.orderBy('year').reverse().toArray();
}
