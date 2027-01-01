import { createRandom } from './random';

const take = (seed: string, count: number) => {
  const random = createRandom(seed);
  return Array.from({ length: count }, random);
};

test('gives the same numbers for the same seed', () => {
  expect(take('floppy', 50)).toEqual(take('floppy', 50));
});

test('gives different numbers for similar seeds', () => {
  expect(take('sleep:2026-01-01', 5)).not.toEqual(take('sleep:2026-01-02', 5));
});

test('stays between 0 and 1, spread evenly', () => {
  const numbers = take('floppy', 10_000);
  expect(Math.min(...numbers)).toBeGreaterThanOrEqual(0);
  expect(Math.max(...numbers)).toBeLessThan(1);
  const average = numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
  expect(average).toBeCloseTo(0.5, 1);
});
