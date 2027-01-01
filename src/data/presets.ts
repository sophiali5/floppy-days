import type { NewTracker } from './repo/trackerRepo';
import type { Level, Tracker } from './types';

export interface Preset extends Pick<
  Tracker,
  'name' | 'icon' | 'kind' | 'unit'
> {
  id: string;
  levels: readonly Readonly<Level>[];
}

// Ranges include `min` but not `max` (see resolveLevel), so each level starts
// exactly where the previous one ends. IDs are saved in entries: once released,
// change labels and colours freely, but never IDs.
export const PRESETS: readonly Preset[] = [
  {
    id: 'sleep',
    name: 'Sleep',
    icon: 'moon',
    kind: 'scale',
    unit: 'hours',
    levels: [
      { id: 'under-3', label: 'Under 3 hrs', color: '#C6697A', min: 0, max: 3 },
      { id: '3-to-5', label: '3-5 hrs', color: '#DA8BB8', min: 3, max: 5 },
      { id: '5-to-7', label: '5-7 hrs', color: '#AB93DA', min: 5, max: 7 },
      { id: '7-to-9', label: '7-9 hrs', color: '#86AEDD', min: 7, max: 9 },
      { id: '9-plus', label: '9+ hrs', color: '#4F6E9E', min: 9 },
    ],
  },
  {
    id: 'water',
    name: 'Water',
    icon: 'coffee',
    kind: 'scale',
    unit: 'glasses',
    levels: [
      { id: '0-to-2', label: '0-2 glasses', color: '#C9E9EF', min: 0, max: 3 },
      { id: '3-to-4', label: '3-4 glasses', color: '#9FD8E3', min: 3, max: 5 },
      { id: '5-to-6', label: '5-6 glasses', color: '#6FBFD0', min: 5, max: 7 },
      { id: '7-to-8', label: '7-8 glasses', color: '#469FB6', min: 7, max: 9 },
      { id: '9-plus', label: '9+ glasses', color: '#2E7A95', min: 9 },
    ],
  },
  {
    id: 'mood',
    name: 'Mood',
    icon: 'smile',
    kind: 'category',
    levels: [
      { id: 'energetic', label: 'Energetic', color: '#F7B77E' },
      { id: 'happy', label: 'Happy', color: '#FBE08A' },
      { id: 'calm', label: 'Calm', color: '#AEDDC0' },
      { id: 'normal', label: 'Normal', color: '#DCCDB6' },
      { id: 'stressed', label: 'Stressed', color: '#CB7F63' },
      { id: 'anxious', label: 'Anxious', color: '#CDB4EA' },
      { id: 'lonely', label: 'Lonely', color: '#9AA5E0' },
      { id: 'sad', label: 'Sad', color: '#7C9FBF' },
      { id: 'angry', label: 'Angry', color: '#C9748A' },
    ],
  },
  {
    id: 'exercise',
    name: 'Exercise',
    icon: 'zap',
    kind: 'scale',
    unit: 'minutes',
    levels: [
      { id: 'none', label: 'None', color: '#DCE7B8', min: 0, max: 1 },
      { id: '1-to-30', label: '1-30 min', color: '#B6DC9E', min: 1, max: 30 },
      {
        id: '30-to-60',
        label: '30 min-1 hr',
        color: '#84C58A',
        min: 30,
        max: 60,
      },
      { id: '60-plus', label: '1+ hr', color: '#4E9E7E', min: 60 },
    ],
  },
  {
    id: 'screen-time',
    name: 'Screen time',
    icon: 'smartphone',
    kind: 'scale',
    unit: 'hours',
    levels: [
      { id: 'under-2', label: 'Under 2 hrs', color: '#E2D2EE', min: 0, max: 2 },
      { id: '2-to-4', label: '2-4 hrs', color: '#C6A7DE', min: 2, max: 4 },
      { id: '4-to-6', label: '4-6 hrs', color: '#A07CC4', min: 4, max: 6 },
      { id: '6-plus', label: '6+ hrs', color: '#6F5196', min: 6 },
    ],
  },
  {
    id: 'study-work',
    name: 'Study / Work',
    icon: 'book-open',
    kind: 'scale',
    unit: 'hours',
    levels: [
      // Under 15 minutes counts as none.
      { id: 'none', label: 'None', color: '#F3DC86', min: 0, max: 0.25 },
      {
        id: 'under-2',
        label: 'Under 2 hrs',
        color: '#F2C75A',
        min: 0.25,
        max: 2,
      },
      { id: '2-to-4', label: '2-4 hrs', color: '#EDA945', min: 2, max: 4 },
      { id: '4-to-6', label: '4-6 hrs', color: '#E38A3C', min: 4, max: 6 },
      { id: '6-plus', label: '6+ hrs', color: '#D06A38', min: 6 },
    ],
  },
  {
    id: 'budget',
    name: 'Budget',
    icon: 'wallet',
    kind: 'category',
    levels: [
      { id: 'under', label: 'Under budget', color: '#A9D3EC' },
      { id: 'on-budget', label: 'On budget', color: '#F6D97E' },
      { id: 'over', label: 'Over budget', color: '#F3B48F' },
      { id: 'no-spend', label: 'No-spend day', color: '#A8DCC3' },
    ],
  },
  {
    id: 'chores',
    name: 'Chores',
    icon: 'bulletlist',
    kind: 'scale',
    levels: [
      { id: 'none', label: 'None', color: '#F5CEDF' },
      { id: 'some', label: 'Some', color: '#F0B3CE' },
      { id: 'all', label: 'All', color: '#E085B2' },
    ],
  },
  {
    id: 'meds',
    name: 'Meds',
    icon: 'heart',
    kind: 'check',
    levels: [
      { id: 'taken', label: 'Taken', color: '#5FB3A8' },
      { id: 'missed', label: 'Missed', color: '#CFC3B6' },
    ],
  },
  {
    id: 'steps',
    name: 'Steps',
    icon: 'map-pin',
    kind: 'scale',
    unit: 'steps',
    levels: [
      {
        id: 'under-3k',
        label: 'Under 3k',
        color: '#D4E2F8',
        min: 0,
        max: 3000,
      },
      { id: '3k-to-6k', label: '3-6k', color: '#A9C4EE', min: 3000, max: 6000 },
      {
        id: '6k-to-10k',
        label: '6-10k',
        color: '#7EA2E0',
        min: 6000,
        max: 10000,
      },
      { id: '10k-plus', label: '10k+', color: '#5A7CC8', min: 10000 },
    ],
  },
];

/** Prepares a preset for createTracker. */
export function presetToTracker(preset: Preset, journalId: string): NewTracker {
  return {
    journalId,
    presetId: preset.id,
    name: preset.name,
    icon: preset.icon,
    kind: preset.kind,
    unit: preset.unit,
    // Copied, so editing one tracker's colours can't change the preset.
    levels: preset.levels.map((level) => ({ ...level })),
  };
}
