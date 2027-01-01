# Floppy Days -- Progress Log

## Status

**Completed**
- M0.1: Vite + React + TypeScript strict scaffold
- M0.2: Tailwind v4, ESLint, Prettier (LF), Vitest smoke test; design references added in design/ (images gitignored, described in design/INSPO.md)
- M0.3: CI (GitHub Actions -- lint, typecheck, test on push/PR)
- M0.4: Vercel deploy -- live at https://floppy-days.vercel.app/, preview deploys on PRs
- M1.1: tokens.css with cream-soda and mint-os themes; Pixelify Sans + DM Sans fonts
- M1.2: Window component (traffic-light dots, close button, status bar) + /dev/ui demo page
- M1.3: Desktop layout -- Menubar (live clock), DesktopIcon grid, Wallpaper (Sophia's meadow-morning sketch PNG); lake-day and dusk-hills wallpapers also in public/wallpapers/ ready for future switching
- M1.4: Zustand windowStore (open/close, Today starts open); 6 empty window stubs in src/features/; React Router replaces window.location.pathname hack; 17 tests passing
- M1.5: useIsMobile hook (matchMedia, live resize); under 768px icons show in 3-column grid, windows open full-screen; focusWindow action keeps only one window open on mobile

**M1 complete** ✅ You can click icons, open empty windows, and the layout works on desktop and mobile.

**M2 complete** ✅ Data layer done; /dev/ui can load or clear the sample year and show what is saved.
- M2.1: Dexie schema v1 (6 tables) in src/data/db.ts, types in src/data/types.ts; fake-indexeddb loaded in test setup; 22 tests passing
- Replace entry prompt (pulled forward from M4.4): reusable ConfirmDialog in src/desktop, wording in src/features/painter/ReplaceEntryDialog.tsx; preview on /dev/ui, not connected to saving yet; 27 tests passing
- M2.2: journalRepo, trackerRepo, entryRepo in src/data/repo/ with unit tests; shared test helpers in src/test/data.ts
- M2.3: local date helpers in src/lib/dates.ts, resolveLevel in src/lib/levels.ts; saveEntry now rejects impossible dates
- M2.4: ten presets in src/data/presets.ts, palette preview on /dev/ui; tests check ranges and colour differences
- M2.5: seeded random in src/lib/random.ts, sample year in src/data/seed.ts, load/clear in src/data/repo/sampleRepo.ts

**Up next**
- M3.1: painter canvas with pointer-event strokes

---

## Decisions

- **Name**: Floppy Days -- each year is a floppy disk, each tracker a file on it
- **Desktop-first**: retro OS chrome, windowed layout
- **Local-first MVP**: IndexedDB via Dexie, no accounts or backend
- **Daily reminders**: live in a "Today" window on the retro desktop
- **TypeScript pinned to ^5**: typescript-eslint@8 peer dep blocks TS v6+; stay on ^5 until constraint lifts
- **Inspo images gitignored**: other people's work, used for style direction only
- **Journal years are not unique**: the sample year must be able to sit alongside a real journal for the same year
- **Sample data flag**: optional `isSample` on Journal; its trackers and entries are found through the journal, so they need no flag of their own. Unindexed, so no migration
- **The sample is the last full year**: a sample of the current year would be mostly future days early in the year
- **Theme type is a closed union**: SPEC's `'cream-soda' | 'mint-os' | string` collapses to `string`, so typos would compile
- **Replacing an entry asks first only if it has a note**: OK replaces the whole entry, note included; X or Esc keeps the old one. Entries without a note are replaced without asking, because frequent warnings get clicked through unread
- **nanoid for IDs, not crypto.randomUUID()**: randomUUID needs HTTPS or localhost, so it would fail when testing the dev server on a phone over Wi-Fi
- **Repos never show UI**: saveEntry always replaces; the Painter checks getEntry for a note and asks first
- **Tests run in New York time**: set in vite.config.ts; CI runs in UTC, where timezone and daylight saving bugs stay hidden
- **Preset level IDs are permanent once released**: entries store them, so labels and colours can change but IDs can't
- **"None" levels**: under 1 minute of exercise or under 15 minutes of study counts as none
- **Preset palettes revised after seeing them on screen**: the palest levels looked like blank days, so no level may be close to the cream window colour (tested), and ramps shift hue as well as lightness. Study / Work 6+ hrs is `#D06A38` because the first choice, `#D9773A`, was too close to 4-6 hrs

---

## Learnings

- **2026-12-28** -- Peer dependencies can block major version upgrades (typescript-eslint@8 and TS6+). Always check peer dep constraints before upgrading.
- **2026-12-28** -- LF vs CRLF: .gitattributes enforces line endings on checkout/commit; Prettier enforces them in the editor. Both are needed -- .gitattributes alone won't reformat files already in the repo.
- **2026-12-28** -- .gitignore only affects untracked files. Files already tracked by Git must be removed from the index with `git rm --cached <path>` before .gitignore takes effect on them.
- **2026-12-28** -- Node version mismatches cause "works on my machine" CI failures. jsdom 31 pulls in undici 7, which requires Node 22+. Always match CI's Node version to what your dependencies actually need, not just the latest LTS.
- **2026-12-28** -- SPAs need a catch-all rewrite rule on the host so direct URL visits and refreshes don't 404. Vercel uses `vercel.json` rewrites for this; without it, any route other than `/` returns a 404 in production.
- **2026-12-29** -- For wallpapers, your own artwork dropped into `public/wallpapers/` as a PNG beats any amount of coded SVG. The app stays decoupled: `Wallpaper.tsx` just renders an `<img>`, and swapping wallpapers later is a one-line string change in a Zustand store. Keep design assets in `design/sketches/` (committed, your work) and never in `design/inspo/` (gitignored, others' work).
- **2026-12-29** -- Zustand state updates must return new objects (spread `{ ...s.open, [id]: true }`), not mutate the existing one. Mutations skip React's re-render detection. BrowserRouter lives in main.tsx so App.tsx stays a pure Routes tree and tests can wrap it in MemoryRouter without double-router issues.
- **2026-12-29** -- `display: inline-flex` sizes to content even with `position: absolute; inset: 0`. Must also pass `width: 100%; height: 100%` explicitly to force a full-screen fill. ESLint flags synchronous setState inside useEffect bodies; use the useState lazy initializer for the initial value instead.
- **2027-01-01** -- A Dexie schema lists only the primary key and indexed fields, not every field. Changing indexes needs a new `version(n)`; adding an unindexed field does not. Test setup must load fake-indexeddb before Dexie because jsdom has no IndexedDB.
- **2027-01-01** -- A database transaction makes several steps succeed or fail together. createTracker reads the last position and adds the new tracker in one transaction, so two quick adds can't get the same position.
- **2027-01-01** -- Two classic date bugs: toISOString() gives the UTC date, which is already tomorrow in the evening in North America; and adding 24 hours is not the same as adding a day, because days are 23 or 25 hours long when the clocks change.

---

## Open items

None right now.
