import {
  addDays,
  daysInMonth,
  daysInYear,
  isISODate,
  toISODate,
  today,
} from './dates';

afterEach(() => {
  vi.useRealTimers();
});

// These tests prove nothing in UTC, so fail loudly if the setting is lost.
test('runs in a timezone that has daylight saving time', () => {
  const winter = new Date(2026, 0, 1).getTimezoneOffset();
  const summer = new Date(2026, 6, 1).getTimezoneOffset();
  expect([winter, summer]).toEqual([300, 240]);
});

test('uses the local date late in the evening', () => {
  const evening = new Date(2026, 0, 1, 21);
  expect(evening.toISOString()).toMatch(/^2026-01-02/); // the bug we avoid
  expect(toISODate(evening)).toBe('2026-01-01');

  vi.useFakeTimers({ now: evening });
  expect(today()).toBe('2026-01-01');
});

test.each(['2026-01-01', '2026-12-31', '2028-02-29', '2026-03-08'])(
  'accepts the real date %s',
  (date) => {
    expect(isISODate(date)).toBe(true);
  }
);

test.each([
  '2026-02-30',
  '2026-02-29',
  '2026-04-31',
  '2026-13-01',
  '2026-00-10',
  '2026-1-1',
  '2026-W01',
  '2026-01-01T09:00',
  '',
])('rejects "%s"', (date) => {
  expect(isISODate(date)).toBe(false);
});

test.each([
  ['into the day the clocks go forward', '2026-03-07', 1, '2026-03-08'],
  ['past the day the clocks go forward', '2026-03-08', 1, '2026-03-09'],
  ['past the day the clocks go back', '2026-11-01', 1, '2026-11-02'],
  ['back over the day the clocks go back', '2026-11-02', -1, '2026-11-01'],
  ['across a year', '2026-12-31', 1, '2027-01-01'],
  ['onto Feb 29 in a leap year', '2028-02-28', 1, '2028-02-29'],
  ['past Feb in a normal year', '2026-02-28', 1, '2026-03-01'],
])('adds days %s', (_name, from, amount, expected) => {
  expect(addDays(from, amount)).toBe(expected);
});

test('visits every day of a year exactly once', () => {
  const days = new Set<string>();
  for (let day = '2026-01-01'; day < '2027-01-01'; day = addDays(day, 1)) {
    days.add(day);
  }
  expect(days.size).toBe(365);
});

test('refuses to add days to an invalid date', () => {
  expect(() => addDays('2026-02-30', 1)).toThrow('Invalid date');
});

test('knows month and year lengths', () => {
  expect(daysInMonth(2026, 1)).toBe(31);
  expect(daysInMonth(2026, 2)).toBe(28);
  expect(daysInMonth(2028, 2)).toBe(29);
  expect(daysInMonth(2026, 12)).toBe(31);
  expect(daysInYear(2026)).toBe(365);
  expect(daysInYear(2028)).toBe(366);
  expect(daysInYear(2100)).toBe(365); // century years are usually not leap years
});
