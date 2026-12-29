import { useWindowStore } from './windowStore';

const INITIAL = { today: true, journal: false, mosaic: false, library: false, settings: false, trash: false };

beforeEach(() => {
  useWindowStore.setState({ open: { ...INITIAL } });
});

test('today window is open on load', () => {
  expect(useWindowStore.getState().open.today).toBe(true);
});

test('openWindow opens a closed window', () => {
  useWindowStore.getState().openWindow('journal');
  expect(useWindowStore.getState().open.journal).toBe(true);
});

test('closeWindow closes an open window', () => {
  useWindowStore.getState().closeWindow('today');
  expect(useWindowStore.getState().open.today).toBe(false);
});

test('openWindow is idempotent', () => {
  useWindowStore.getState().openWindow('today');
  useWindowStore.getState().openWindow('today');
  expect(useWindowStore.getState().open.today).toBe(true);
});
