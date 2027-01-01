import { addDays } from '../lib/dates';
import { resolveLevel } from '../lib/levels';
import { createRandom } from '../lib/random';
import { PRESETS, type Preset } from './presets';
import type { Entry } from './types';

/** The presets in the sample year, in display order. */
export const SAMPLE_PRESET_IDS = [
  'sleep',
  'mood',
  'water',
  'exercise',
  'screen-time',
  'study-work',
] as const;

type SamplePresetId = (typeof SAMPLE_PRESET_IDS)[number];

export interface SampleEntry extends Pick<Entry, 'date' | 'levelId' | 'value'> {
  presetId: SamplePresetId;
}

export function getSamplePreset(id: SamplePresetId): Preset {
  const preset = PRESETS.find((p) => p.id === id);
  if (!preset) throw new Error(`Preset not found: ${id}`);
  return preset;
}

type Season = 'term' | 'exams' | 'summer' | 'break';

function getSeason(month: number, day: number): Season {
  if (month === 4 && day >= 8 && day <= 27) return 'exams';
  if (month === 12 && day >= 4 && day <= 20) return 'exams';
  if (month === 12 && day > 20) return 'break';
  if (month === 1 && day <= 4) return 'break';
  return month >= 5 && month <= 8 ? 'summer' : 'term';
}

/** What a typical day looks like in each part of a student's year. */
const SEASONS: Record<
  Season,
  {
    sleep: number;
    study: number;
    weekendStudy: number;
    exerciseChance: number;
    screen: number;
    water: number;
  }
> = {
  term: {
    sleep: 7.2,
    study: 4.2,
    weekendStudy: 2,
    exerciseChance: 0.45,
    screen: 3.6,
    water: 5.2,
  },
  exams: {
    sleep: 5.4,
    study: 7,
    weekendStudy: 6.5,
    exerciseChance: 0.15,
    screen: 3,
    water: 4,
  },
  summer: {
    sleep: 7.9,
    study: 1.6,
    weekendStudy: 0,
    exerciseChance: 0.75,
    screen: 2.8,
    water: 7,
  },
  break: {
    sleep: 8.8,
    study: 0,
    weekendStudy: 0,
    exerciseChance: 0.35,
    screen: 5,
    water: 4.8,
  },
};

/** How likely each mood is, before sleep is taken into account. */
const MOOD_WEIGHTS: Record<Season, Record<string, number>> = {
  term: {
    energetic: 2,
    happy: 4,
    calm: 4,
    normal: 5,
    stressed: 3,
    anxious: 2,
    lonely: 1,
    sad: 1,
    angry: 0.5,
  },
  exams: {
    energetic: 0.5,
    happy: 1,
    calm: 1,
    normal: 3,
    stressed: 8,
    anxious: 5,
    lonely: 1,
    sad: 1,
    angry: 1,
  },
  summer: {
    energetic: 5,
    happy: 8,
    calm: 5,
    normal: 3,
    stressed: 0.5,
    anxious: 0.5,
    lonely: 1,
    sad: 0.5,
    angry: 0.5,
  },
  break: {
    energetic: 2,
    happy: 6,
    calm: 7,
    normal: 3,
    stressed: 0.3,
    anxious: 0.5,
    lonely: 1.5,
    sad: 0.5,
    angry: 0.3,
  },
};

const GOOD_MOODS = ['energetic', 'happy', 'calm'];

/**
 * Makes up a believable student year for the sample journal. The same year and
 * seed always give the same entries. Some days are blank, like a real journal.
 */
export function generateSampleYear(
  year: number,
  seed = 'floppy-days'
): SampleEntry[] {
  const random = createRandom(`${seed}:${year}`);

  /** A value near `middle`. Averaging makes far-off values rarer. */
  const near = (middle: number, spread: number) =>
    middle + ((random() + random() + random()) / 1.5 - 1) * spread;

  const pickMood = (season: Season, lastSleep: number) => {
    const sleepBoost = lastSleep >= 7 ? 1.5 : lastSleep < 5 ? 0.5 : 1;
    const weights = Object.entries(MOOD_WEIGHTS[season]).map(
      ([mood, weight]) =>
        [
          mood,
          GOOD_MOODS.includes(mood) ? weight * sleepBoost : weight,
        ] as const
    );
    let left = random() * weights.reduce((sum, [, weight]) => sum + weight, 0);
    for (const [mood, weight] of weights) {
      left -= weight;
      if (left < 0) return mood;
    }
    return 'normal';
  };

  const entries: SampleEntry[] = [];
  let lastSleep = 8;

  for (
    let date = `${year}-01-01`;
    date <= `${year}-12-31`;
    date = addDays(date, 1)
  ) {
    const [, month, day] = date.split('-').map(Number);
    const weekday = new Date(year, month - 1, day).getDay();
    const isWeekend = weekday === 0 || weekday === 6;
    const season = getSeason(month, day);
    const typical = SEASONS[season];

    const allNighter = season === 'exams' && random() < 0.12;
    const sleep = allNighter
      ? 2
      : toHalf(near(typical.sleep + (isWeekend ? 0.8 : 0), 2.5), 3, 12);
    const exercise =
      random() < typical.exerciseChance ? Math.round(near(45, 35)) : 0;
    const values: Record<Exclude<SamplePresetId, 'mood'>, number> = {
      sleep,
      exercise,
      water: Math.max(
        0,
        Math.round(near(typical.water + (exercise > 0 ? 1 : 0), 3.5))
      ),
      'screen-time': toHalf(
        near(typical.screen + (isWeekend ? 1.2 : 0), 2.5),
        0,
        12
      ),
      'study-work': toHalf(
        near(isWeekend ? typical.weekendStudy : typical.study, 2.5),
        0,
        12
      ),
    };
    const mood = pickMood(season, lastSleep);
    lastSleep = sleep;

    // Forgotten days: a short gap in February, plus the odd day all year.
    const forgotDay = (month === 2 && day >= 9 && day <= 13) || random() < 0.03;

    for (const presetId of SAMPLE_PRESET_IDS) {
      const forgotTracker = random() < 0.04;
      if (forgotDay || forgotTracker) continue;

      if (presetId === 'mood') {
        entries.push({ presetId, date, levelId: mood });
        continue;
      }
      const value = values[presetId];
      const level = resolveLevel([...getSamplePreset(presetId).levels], value);
      if (!level) throw new Error(`No ${presetId} level for ${value}`);
      entries.push({ presetId, date, levelId: level.id, value });
    }
  }

  return entries;
}

/** Rounds to the nearest half, kept between min and max. */
function toHalf(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Math.round(value * 2) / 2));
}
