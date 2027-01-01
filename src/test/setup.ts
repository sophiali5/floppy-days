import '@testing-library/jest-dom/vitest';
// jsdom has no IndexedDB. Load the fake here, before any test imports Dexie.
import 'fake-indexeddb/auto';

// jsdom has no modal dialogs. Stand in with just the open/closed state.
HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};
HTMLDialogElement.prototype.close = function () {
  this.open = false;
};
