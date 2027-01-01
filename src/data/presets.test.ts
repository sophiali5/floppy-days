import { resolveLevel } from '../lib/levels';
import { clearDb } from '../test/data';
import { PRESETS, presetToTracker } from './presets';
import { createJournal } from './repo/journalRepo';
import { createTracker, listTrackers } from './repo/trackerRepo';

/** Converts a hex colour to CIELAB, where distance matches how we see colour. */
function toLab(hex: string): number[] {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const [x, y, z] = [
    (0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.9505,
    0.2126 * r + 0.7152 * g + 0.0722 * b,
    (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.089,
  ].map((t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116));
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

function colourDistance(a: string, b: string): number {
  const labB = toLab(b);
  return Math.hypot(...toLab(a).map((value, i) => value - labB[i]));
}

// A difference of about 2 is just visible side by side; small grid cells need
// much more than that.
const MIN_DISTANCE = 10;

// --surface in tokens.css. A level close to it would look like a blank day.
const WINDOW_CREAM = '#FFFDF6';
const MIN_DISTANCE_FROM_CREAM = 15;

test('includes the ten presets from the spec, with unique IDs', () => {
  expect(PRESETS).toHaveLength(10);
  expect(new Set(PRESETS.map((p) => p.id)).size).toBe(10);
});

describe.each(PRESETS.map((preset) => [preset.name, preset] as const))(
  '%s',
  (_name, { kind, levels }) => {
    test('has a label and a valid colour on every level', () => {
      for (const level of levels) {
        expect(level.label.trim()).not.toBe('');
        expect(level.color).toMatch(/^#[0-9A-F]{6}$/);
      }
      expect(new Set(levels.map((l) => l.label)).size).toBe(levels.length);
    });

    test('has no level that could pass for a blank day', () => {
      for (const { label, color } of levels) {
        expect(colourDistance(color, WINDOW_CREAM), label).toBeGreaterThan(
          MIN_DISTANCE_FROM_CREAM
        );
      }
    });

    test('has colours that are easy to tell apart', () => {
      levels.forEach((a, i) => {
        // Scales read in order, so neighbours matter most. Categories have no
        // order, so every pair must differ.
        const others =
          kind === 'scale' ? levels.slice(i + 1, i + 2) : levels.slice(i + 1);
        for (const b of others) {
          expect(
            colourDistance(a.color, b.color),
            `${a.label} vs ${b.label}`
          ).toBeGreaterThan(MIN_DISTANCE);
        }
      });
    });
  }
);

test('numeric presets cover every value from 0 up, with no gaps', () => {
  const numeric = PRESETS.filter((p) => p.levels.some((l) => l.max));
  expect(numeric.map((p) => p.id)).toEqual([
    'sleep',
    'water',
    'exercise',
    'screen-time',
    'study-work',
    'steps',
  ]);

  for (const { levels } of numeric) {
    expect(levels[0].min).toBe(0);
    expect(levels[levels.length - 1].max).toBeUndefined();
    levels.forEach((level, i) => {
      if (i > 0) expect(level.min).toBe(levels[i - 1].max);
      expect(resolveLevel([...levels], level.min!)).toBe(level);
    });
  }
});

test('every preset can be saved as a tracker', async () => {
  await clearDb();
  const journal = await createJournal({ year: 2027 });
  for (const preset of PRESETS) {
    await createTracker(presetToTracker(preset, journal.id));
  }
  const saved = await listTrackers(journal.id);
  expect(saved.map((t) => t.presetId)).toEqual(PRESETS.map((p) => p.id));
});

test('editing a tracker’s levels leaves the preset alone', () => {
  const original = PRESETS[0].levels[0].color;
  presetToTracker(PRESETS[0], 'journal').levels[0].color = '#FFFFFF';
  expect(PRESETS[0].levels[0].color).toBe(original);
});
