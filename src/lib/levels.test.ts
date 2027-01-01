import type { Level } from '../data/types';
import { resolveLevel } from './levels';

const level = (id: string, min?: number, max?: number): Level => ({
  id,
  label: id,
  color: '#9B7FD1',
  min,
  max,
});

const sleep = [
  level('<3', undefined, 3),
  level('3-5', 3, 5),
  level('5-7', 5, 7),
  level('7-9', 7, 9),
  level('9+', 9),
];

test.each([
  [0, '<3'],
  [2.99, '<3'],
  [3, '3-5'],
  [6.99, '5-7'],
  [7, '7-9'],
  [7.5, '7-9'],
  [9, '9+'],
  [24, '9+'],
])('puts %s hours in %s', (hours, expected) => {
  expect(resolveLevel(sleep, hours)?.id).toBe(expected);
});

test('returns nothing when no level fits', () => {
  const withGap = [level('low', 0, 2), level('high', 5)];
  expect(resolveLevel(withGap, 3)).toBeUndefined();
  expect(resolveLevel(withGap, -1)).toBeUndefined();
  expect(resolveLevel(sleep, NaN)).toBeUndefined();
  expect(resolveLevel([], 1)).toBeUndefined();
});

test('never matches levels without a range', () => {
  expect(resolveLevel([level('happy'), level('calm')], 1)).toBeUndefined();
});
