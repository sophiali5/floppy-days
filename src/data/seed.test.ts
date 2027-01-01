import { isISODate } from '../lib/dates';
import {
  generateSampleYear,
  getSamplePreset,
  SAMPLE_PRESET_IDS,
  type SampleEntry,
} from './seed';

const sample = generateSampleYear(2026);

const monthOf = (entry: SampleEntry) => Number(entry.date.slice(5, 7));
const SUMMER = [5, 6, 7, 8];
const TERM = [2, 3, 10, 11];

function average(presetId: string, include: (entry: SampleEntry) => boolean) {
  const values = sample
    .filter((entry) => entry.presetId === presetId && include(entry))
    .map((entry) => entry.value!);
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

const inExams = ({ date }: SampleEntry) =>
  date >= '2026-04-08' && date <= '2026-04-27';
const inMonths = (months: number[]) => (entry: SampleEntry) =>
  months.includes(monthOf(entry));

test('gives the same year for the same seed', () => {
  expect(generateSampleYear(2026)).toEqual(sample);
  expect(generateSampleYear(2026, 'another seed')).not.toEqual(sample);
});

test('only creates real dates, known levels, and one entry a day', () => {
  for (const { presetId, date, levelId } of sample) {
    expect(isISODate(date) && date.startsWith('2026-')).toBe(true);
    const levelIds = getSamplePreset(presetId).levels.map((level) => level.id);
    expect(levelIds).toContain(levelId);
  }
  const keys = sample.map((entry) => `${entry.presetId}:${entry.date}`);
  expect(new Set(keys).size).toBe(keys.length);
});

test('looks full, but with some blank days', () => {
  for (const presetId of SAMPLE_PRESET_IDS) {
    const days = sample.filter((entry) => entry.presetId === presetId).length;
    expect(days).toBeGreaterThan(365 * 0.85);
    expect(days).toBeLessThan(365);
  }
  expect(sample.some((entry) => entry.date === '2026-02-10')).toBe(false);
});

test('uses every level, so each legend makes sense', () => {
  for (const presetId of SAMPLE_PRESET_IDS) {
    const used = new Set(
      sample.filter((e) => e.presetId === presetId).map((e) => e.levelId)
    );
    expect(used.size, presetId).toBe(getSamplePreset(presetId).levels.length);
  }
});

test('tells the story of a student year', () => {
  expect(average('sleep', inExams)).toBeLessThan(
    average('sleep', inMonths(TERM)) - 1
  );
  expect(average('study-work', inExams)).toBeGreaterThan(
    average('study-work', inMonths(TERM)) + 1
  );
  expect(average('exercise', inMonths(SUMMER))).toBeGreaterThan(
    average('exercise', inMonths(TERM)) * 1.3
  );
});

test('includes Feb 29 in a leap year', () => {
  const dates = generateSampleYear(2028).map((entry) => entry.date);
  expect(dates).toContain('2028-02-29');
});
