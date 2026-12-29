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
import { useWindowStore } from '../app/windowStore';
import { TodayWindow } from '../features/today/TodayWindow';
import { JournalWindow } from '../features/journal/JournalWindow';
import { MosaicWindow } from '../features/mosaic/MosaicWindow';
import { LibraryWindow } from '../features/trackers/LibraryWindow';
import { SettingsWindow } from '../features/settings/SettingsWindow';
import { TrashWindow } from '../features/trackers/TrashWindow';

export function Desktop() {
  const { open, openWindow, closeWindow } = useWindowStore();

  return (
    <div style={{ position: 'fixed', inset: 0, display: 'flex', flexDirection: 'column' }}>
      <Menubar />

      {/* Wallpaper surface */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <Wallpaper />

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
          <DesktopIcon label="New disk" icon={<NewDiskIcon />} variant="dashed" />
          <DesktopIcon label="Today.exe" icon={<TodayIcon />}   onClick={() => openWindow('today')} />
          <DesktopIcon label="2026.flp"  icon={<FloppyIcon />}  onClick={() => openWindow('journal')} />
          <DesktopIcon label="Mosaic"    icon={<MosaicIcon />}  onClick={() => openWindow('mosaic')} />
          <DesktopIcon label="Library"   icon={<LibraryIcon />} onClick={() => openWindow('library')} />
          <DesktopIcon label="Settings"  icon={<SettingsIcon />} onClick={() => openWindow('settings')} />
        </div>

        {/* Trash -- bottom right */}
        <div style={{ position: 'absolute', bottom: 12, right: 12, zIndex: 1 }}>
          <DesktopIcon label="Trash" icon={<TrashIcon />} onClick={() => openWindow('trash')} />
        </div>

        {/* Open windows -- cascaded so they don't overlap perfectly */}
        {open.today    && <TodayWindow    onClose={() => closeWindow('today')}    style={{ position: 'absolute', top: 50,  left: 90,  zIndex: 10 }} />}
        {open.journal  && <JournalWindow  onClose={() => closeWindow('journal')}  style={{ position: 'absolute', top: 70,  left: 110, zIndex: 10 }} />}
        {open.mosaic   && <MosaicWindow   onClose={() => closeWindow('mosaic')}   style={{ position: 'absolute', top: 60,  left: 130, zIndex: 10 }} />}
        {open.library  && <LibraryWindow  onClose={() => closeWindow('library')}  style={{ position: 'absolute', top: 80,  left: 100, zIndex: 10 }} />}
        {open.settings && <SettingsWindow onClose={() => closeWindow('settings')} style={{ position: 'absolute', top: 65,  left: 120, zIndex: 10 }} />}
        {open.trash    && <TrashWindow    onClose={() => closeWindow('trash')}     style={{ position: 'absolute', top: 90,  left: 140, zIndex: 10 }} />}
      </div>
    </div>
  );
}
