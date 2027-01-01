import { clearDb } from '../../test/data';
import { createJournal, getJournal, listJournals } from './journalRepo';

beforeEach(clearDb);

test('creates a journal that can be read back', async () => {
  const journal = await createJournal({ year: 2026, name: '  Third year ' });
  expect(journal.name).toBe('Third year');
  expect(await getJournal(journal.id)).toEqual(journal);
});

test('names a journal after its year by default', async () => {
  expect((await createJournal({ year: 2027 })).name).toBe('My 2027');
  expect((await createJournal({ year: 2028, name: ' ' })).name).toBe('My 2028');
});

test('allows two journals for the same year', async () => {
  const first = await createJournal({ year: 2026 });
  const second = await createJournal({ year: 2026 });
  expect(first.id).not.toBe(second.id);
  expect(await listJournals()).toHaveLength(2);
});

test('lists the newest year first', async () => {
  await createJournal({ year: 2026 });
  await createJournal({ year: 2027 });
  await createJournal({ year: 2025 });
  expect((await listJournals()).map((j) => j.year)).toEqual([2027, 2026, 2025]);
});

test.each([26, 2026.5, NaN, 10000])('rejects the year %s', async (year) => {
  await expect(createJournal({ year })).rejects.toThrow('Invalid journal year');
  expect(await listJournals()).toEqual([]);
});
