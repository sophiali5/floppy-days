import {
  addDays as addCalendarDays,
  format,
  getDaysInMonth,
  getDaysInYear,
  isValid,
  parseISO,
} from 'date-fns';
import type { ISODate } from '../data/types';

/** The calendar date in the user's timezone. toISOString() would give UTC's. */
export function toISODate(date: Date): ISODate {
  return format(date, 'yyyy-MM-dd');
}

export function today(): ISODate {
  return toISODate(new Date());
}

/** True only for real dates written as YYYY-MM-DD, so not 2026-02-30. */
export function isISODate(text: string): boolean {
  // parseISO also accepts other formats (e.g. 2026-W01), so check the shape too.
  return /^\d{4}-\d{2}-\d{2}$/.test(text) && isValid(parseISO(text));
}

/**
 * Moves by calendar days; use a negative amount to go back. Adding 24 hours
 * instead would go wrong when the clocks change, as those days are 23 or 25
 * hours long.
 */
export function addDays(date: ISODate, amount: number): ISODate {
  if (!isISODate(date)) throw new Error(`Invalid date: ${date}`);
  return toISODate(addCalendarDays(parseISO(date), amount));
}

/** `month` is 1-12, matching date strings (JavaScript's Date uses 0-11). */
export function daysInMonth(year: number, month: number): number {
  return getDaysInMonth(new Date(year, month - 1, 1));
}

/** 366 in leap years, otherwise 365. */
export function daysInYear(year: number): number {
  return getDaysInYear(new Date(year, 0, 1));
}
