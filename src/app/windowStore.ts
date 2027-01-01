import { create } from 'zustand';

export type WindowId =
  'today' | 'journal' | 'mosaic' | 'library' | 'settings' | 'trash';

const ALL_WINDOWS: WindowId[] = [
  'today',
  'journal',
  'mosaic',
  'library',
  'settings',
  'trash',
];

type OpenMap = Record<WindowId, boolean>;

function makeOpenMap(
  initial: Partial<Record<WindowId, boolean>> = {}
): OpenMap {
  return Object.fromEntries(
    ALL_WINDOWS.map((id) => [id, initial[id] ?? false])
  ) as OpenMap;
}

interface WindowStore {
  open: OpenMap;
  openWindow: (id: WindowId) => void;
  closeWindow: (id: WindowId) => void;
  /** Mobile-only: closes every window then opens the given one. */
  focusWindow: (id: WindowId) => void;
}

export const useWindowStore = create<WindowStore>((set) => ({
  open: makeOpenMap({ today: true }), // Today opens on load per SPEC section 5
  openWindow: (id) => set((s) => ({ open: { ...s.open, [id]: true } })),
  closeWindow: (id) => set((s) => ({ open: { ...s.open, [id]: false } })),
  focusWindow: (id) => set(() => ({ open: makeOpenMap({ [id]: true }) })),
}));
