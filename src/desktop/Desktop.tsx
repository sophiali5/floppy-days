import { Menubar } from './Menubar';
import { DesktopIcon } from './DesktopIcon';
import {
  NewDiskIcon,
  TodayIcon,
  FloppyIcon,
  MosaicIcon,
  LibraryIcon,
  SettingsIcon,
  TrashIcon,
} from './icons';
import { Wallpaper } from './Wallpaper';
import { useWindowStore, type WindowId } from '../app/windowStore';
import { useIsMobile } from '../lib/useIsMobile';
import { TodayWindow } from '../features/today/TodayWindow';
import { JournalWindow } from '../features/journal/JournalWindow';
import { MosaicWindow } from '../features/mosaic/MosaicWindow';
import { LibraryWindow } from '../features/trackers/LibraryWindow';
import { SettingsWindow } from '../features/settings/SettingsWindow';
import { TrashWindow } from '../features/trackers/TrashWindow';

/** Renders the right window component for a given id. */
function WindowPanel({
  id,
  onClose,
  style,
}: {
  id: WindowId;
  onClose: () => void;
  style?: React.CSSProperties;
}) {
  switch (id) {
    case 'today':
      return <TodayWindow onClose={onClose} style={style} />;
    case 'journal':
      return <JournalWindow onClose={onClose} style={style} />;
    case 'mosaic':
      return <MosaicWindow onClose={onClose} style={style} />;
    case 'library':
      return <LibraryWindow onClose={onClose} style={style} />;
    case 'settings':
      return <SettingsWindow onClose={onClose} style={style} />;
    case 'trash':
      return <TrashWindow onClose={onClose} style={style} />;
  }
}

export function Desktop() {
  const { open, openWindow, closeWindow, focusWindow } = useWindowStore();
  const isMobile = useIsMobile();

  // On mobile, find the one open window (if any).
  const ALL_IDS: WindowId[] = [
    'today',
    'journal',
    'mosaic',
    'library',
    'settings',
    'trash',
  ];
  const mobileActiveId = isMobile ? ALL_IDS.find((id) => open[id]) : undefined;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Menubar />

      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <Wallpaper />

        {isMobile ? (
          mobileActiveId ? (
            /* ── Mobile: full-screen window ── */
            <WindowPanel
              id={mobileActiveId}
              onClose={() => closeWindow(mobileActiveId)}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                zIndex: 20,
                borderRadius: 0,
                boxShadow: 'none',
              }}
            />
          ) : (
            /* ── Mobile: home screen icon grid ── */
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 16,
                padding: '24px 16px',
                alignContent: 'start',
                zIndex: 1,
              }}
            >
              <DesktopIcon
                label="New disk"
                icon={<NewDiskIcon />}
                variant="dashed"
              />
              <DesktopIcon
                label="Today.exe"
                icon={<TodayIcon />}
                onClick={() => focusWindow('today')}
              />
              <DesktopIcon
                label="2026.flp"
                icon={<FloppyIcon />}
                onClick={() => focusWindow('journal')}
              />
              <DesktopIcon
                label="Mosaic"
                icon={<MosaicIcon />}
                onClick={() => focusWindow('mosaic')}
              />
              <DesktopIcon
                label="Library"
                icon={<LibraryIcon />}
                onClick={() => focusWindow('library')}
              />
              <DesktopIcon
                label="Settings"
                icon={<SettingsIcon />}
                onClick={() => focusWindow('settings')}
              />
              <DesktopIcon
                label="Trash"
                icon={<TrashIcon />}
                onClick={() => focusWindow('trash')}
              />
            </div>
          )
        ) : (
          /* ── Desktop: icon column + floating windows ── */
          <>
            {/* Left icon column */}
            <div
              style={{
                position: 'absolute',
                top: 12,
                left: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                zIndex: 1,
              }}
            >
              <DesktopIcon
                label="New disk"
                icon={<NewDiskIcon />}
                variant="dashed"
              />
              <DesktopIcon
                label="Today.exe"
                icon={<TodayIcon />}
                onClick={() => openWindow('today')}
              />
              <DesktopIcon
                label="2026.flp"
                icon={<FloppyIcon />}
                onClick={() => openWindow('journal')}
              />
              <DesktopIcon
                label="Mosaic"
                icon={<MosaicIcon />}
                onClick={() => openWindow('mosaic')}
              />
              <DesktopIcon
                label="Library"
                icon={<LibraryIcon />}
                onClick={() => openWindow('library')}
              />
              <DesktopIcon
                label="Settings"
                icon={<SettingsIcon />}
                onClick={() => openWindow('settings')}
              />
            </div>

            {/* Trash -- bottom right */}
            <div
              style={{ position: 'absolute', bottom: 12, right: 12, zIndex: 1 }}
            >
              <DesktopIcon
                label="Trash"
                icon={<TrashIcon />}
                onClick={() => openWindow('trash')}
              />
            </div>

            {/* Floating windows -- cascaded positions */}
            {open.today && (
              <TodayWindow
                onClose={() => closeWindow('today')}
                style={{ position: 'absolute', top: 50, left: 90, zIndex: 10 }}
              />
            )}
            {open.journal && (
              <JournalWindow
                onClose={() => closeWindow('journal')}
                style={{ position: 'absolute', top: 70, left: 110, zIndex: 10 }}
              />
            )}
            {open.mosaic && (
              <MosaicWindow
                onClose={() => closeWindow('mosaic')}
                style={{ position: 'absolute', top: 60, left: 130, zIndex: 10 }}
              />
            )}
            {open.library && (
              <LibraryWindow
                onClose={() => closeWindow('library')}
                style={{ position: 'absolute', top: 80, left: 100, zIndex: 10 }}
              />
            )}
            {open.settings && (
              <SettingsWindow
                onClose={() => closeWindow('settings')}
                style={{ position: 'absolute', top: 65, left: 120, zIndex: 10 }}
              />
            )}
            {open.trash && (
              <TrashWindow
                onClose={() => closeWindow('trash')}
                style={{ position: 'absolute', top: 90, left: 140, zIndex: 10 }}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
