import type { Level } from '../data/types';

/**
 * Finds the level a number belongs to. `min` is included and `max` is not, so a
 * value on a boundary (exactly 7 hours) belongs only to the higher level.
 * Returns undefined if no level fits, rather than guessing one.
 */
export function resolveLevel(
  levels: Level[],
  value: number
): Level | undefined {
  // NaN needs no special case: every comparison with it is false.
  return levels.find(({ min, max }) => {
    // Levels with no range (e.g. moods) can't be matched to a number.
    if (min === undefined && max === undefined) return false;
    return value >= (min ?? -Infinity) && value < (max ?? Infinity);
  });
}
