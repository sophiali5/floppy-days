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

**Up next**
- M1.4: Open/close windows via Zustand store + routes

---

## Decisions

- **Name**: Floppy Days -- each year is a floppy disk, each tracker a file on it
- **Desktop-first**: retro OS chrome, windowed layout
- **Local-first MVP**: IndexedDB via Dexie, no accounts or backend
- **Daily reminders**: live in a "Today" window on the retro desktop
- **TypeScript pinned to ^5**: typescript-eslint@8 peer dep blocks TS v6+; stay on ^5 until constraint lifts
- **Inspo images gitignored**: other people's work, used for style direction only

---

## Learnings

- **2026-12-28** -- Peer dependencies can block major version upgrades (typescript-eslint@8 and TS6+). Always check peer dep constraints before upgrading.
- **2026-12-28** -- LF vs CRLF: .gitattributes enforces line endings on checkout/commit; Prettier enforces them in the editor. Both are needed -- .gitattributes alone won't reformat files already in the repo.
- **2026-12-28** -- .gitignore only affects untracked files. Files already tracked by Git must be removed from the index with `git rm --cached <path>` before .gitignore takes effect on them.
- **2026-12-28** -- Node version mismatches cause "works on my machine" CI failures. jsdom 31 pulls in undici 7, which requires Node 22+. Always match CI's Node version to what your dependencies actually need, not just the latest LTS.
- **2026-12-28** -- SPAs need a catch-all rewrite rule on the host so direct URL visits and refreshes don't 404. Vercel uses `vercel.json` rewrites for this; without it, any route other than `/` returns a 404 in production.
- **2026-12-29** -- For wallpapers, your own artwork dropped into `public/wallpapers/` as a PNG beats any amount of coded SVG. The app stays decoupled: `Wallpaper.tsx` just renders an `<img>`, and swapping wallpapers later is a one-line string change in a Zustand store. Keep design assets in `design/sketches/` (committed, your work) and never in `design/inspo/` (gitignored, others' work).

---

## Open items

- Confirm `git config user.email` matches the sophiali5 GitHub account email (some early commits show sophia5li as a contributor)
- Confirm `git config user.email` matches the sophiali5 GitHub account email (some early commits show sophia5li as a contributor)
