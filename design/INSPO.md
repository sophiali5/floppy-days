# Design references

The images live in `design/inspo/` (gitignored: they're other people's work). This file is committed so the *intent* is saved even though the images aren't. Use them for direction only: never copy artwork, icons, characters, logos or text from them.

## Overall direction

Cream retro desktop, soft pastel windows, chunky dark-brown outlines with hard offset shadows, pixel icons, a dreamy pastel pixel-nature wallpaper, calm and cozy. Think "a 90s computer that a bullet journaler decorated." Tokens are in `docs/SPEC.md` section 7.

**Style rule when references disagree:** flat cream windows with thick outlines and hard shadows (ui/01, 02, 05) win over beveled Windows 98 chrome (ui/07, 08) and glossy gradients (journal/09). Use the beveled/glossy ones for *layout and feature ideas* only.

## ui/ – the app shell (Milestone 1)

| File | Take this | Leave this |
|---|---|---|
| `01-cream-desktop-folders.png` | **Main style reference.** Cream windows, thick outlines, hard shadows, labelled outline icons, friendly system dialog | The jokes and file names |
| `02-cream-file-explorer.png` | **Disk window** (a journal's floppy disk opened): back/forward, list/grid toggle, search box, file grid with labels, grouped sections | The file names and icons' content |
| `03-cream-welcome-dock-sky.png` | Welcome/onboarding dialog layout (illustration left, short feature list right); bottom **dock**; sky wallpaper | The jokes |
| `04-cream-installer-progress.png` | Progress bar → our **"Saving..." bar** when a day is coloured; dialog buttons | The text |
| `05-cream-window-kit.png` | Window components in our exact palette: title bars, dialogs, sliders, search bar, notification, pixel cursors | – |
| `06-mint-os-windows.png` | The **mint-os** theme; ".EXE" window titles; pixel clouds | The avatar and personal content |
| `07-dear-os-full-desktop.png` | Full-desktop composition: many windows layered, top menu bar, taskbar with clock, **calendar window** (Today/date ideas), big date widget, status bar on explorer | Beveled Win98 chrome, album branding and text |
| `08-poot-os-explorer-settings.png` | Settings controls for the **custom tracker editor**: sliders, radio buttons, checkboxes, colour picker, Apply/Cancel; disk icons on the desktop | Beveled chrome, its logo and icons |
| `09-pixel-storage-icons-floppy.png` | **Floppy disk icon** style: chunky, soft brown on pastel; also CD/cassette for possible archive icons | Draw our own; don't trace |
| `10-pixel-icons-daily-life.png` | **Tracker icon** style: 2-colour pixel icons (moon = sleep, book = study, phone = screen time, clock = reminders, coffee, battery = energy) | Draw or source our own with a licence |
| `11-wallpaper-willow-river.png` | **Desktop wallpaper direction:** pastel pixel landscape, pink clouds, river, lilac hills (nature/paddling feel) | Commission or draw our own; don't use this file |
| `12-wallpaper-flower-meadow.png` | Alternate wallpaper mood (brighter, flowers, distant mountains) | Same as above |
| `13-pastel-swatch-grid.png` | **Palette source** for tracker level colours: soft, evenly spaced pastels across the whole hue wheel | – |
| `14-pastel-os-icon-set.png` | **Closest match to our icon style:** pink/butter/teal pixel icons with a dark plum outline; folders, stacked disks, notepads, envelopes, cursors, hourglass, CDs. Use for desktop icons, cursors and the Trash/Library/Settings set | The characters (copyrighted) and social logos; it's an artist's set (mayke.arth), so style only |
| `15-retro-device-icons-floppy.png` | **Floppy disk icon** with a label stripe (great for `2026.flp`); bold blue outline on pink; clock/device icons | It's an artist's set (Takoyaki Pixel); style only, our outline colour stays brown |

## journal/ – trackers, painter, Today, mosaic (Milestones 3–6)

| File | Take this | Leave this |
|---|---|---|
| `01-mood-in-pixels-grid.png` | **Tracker grid layout:** months J–D as columns, days 1–31 as rows, legend with swatches on the right, title on top | Its exact palette |
| `02-pastel-year-in-pixels.png` | **The end goal:** how beautiful a full year should look; soft, muted colours on cream paper; legend at the bottom | Month-as-rows layout (we use month columns) |
| `03-multi-tracker-legends.png` | Many tracker types side by side (health, training, steps, naps) and clear **legends with ranges** (e.g. "0–2000 steps") → presets + Mosaic | It's a competitor app (Pixa); don't copy its UI |
| `04-bujo-spread-multi-tracker.png` | **Mosaic idea:** several trackers on one spread; warm paper tones | Line graphs (not MVP) |
| `05-shower-tracker-marker.png` | The **painter feel:** a marker filling a square; slightly imperfect hand-coloured cells | – |
| `06-marker-swatches-fan.png` | **Marker texture:** streaky edges, darker overlap where strokes cross (our multiply blend) | – |
| `07-marker-gradient-scales.png` | **Level scales:** light-to-dark families of one hue (e.g. B32→B39) → ordered levels like sleep or water | Exact brand colour codes |
| `08-daily-log-checklist.png` | **Today window:** date header, short bulleted check-ins, one clear list per day | Lined paper look |
| `09-sticky-note-window.png` | **Daily note** feature (should-have): a small note window attached to a day | Glossy gradient title bar |

## later/ – stretch features (after MVP)

| File | Take this |
|---|---|
| `01-frog-pixel-reveal.png` | A pixel picture that reveals itself as progress fills (possible year-end reward) |
| `02-gamify-stats.png` | Stats/XP tone, especially "no XP lost for taking rest" |
| `03-pastel-card.png` | Soft rounded card for achievements or onboarding tips |
| `04-screentime-bars.png` | A bar-style tracker view as an alternative to grids |
| `05-pixel-profile-stats.png` | **Profile card:** pixel avatar, level title, soft HP/PP-style bars → gentle wellness stats; tabbed panel |
| `06-character-customization.png` | **Avatar creator layout:** part slots around a preview, arrows to cycle, name/details list below (it's from a game: layout only, no characters) |
