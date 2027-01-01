import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// A fixed timezone with daylight saving time, so date bugs show up in tests. CI
// runs in UTC, which would hide them.
if (process.env.VITEST) process.env.TZ = 'America/New_York';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
});
