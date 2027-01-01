import '@testing-library/jest-dom/vitest';
// jsdom has no IndexedDB. Load the fake here, before any test imports Dexie.
import 'fake-indexeddb/auto';
