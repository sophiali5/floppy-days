import { type ReactNode } from 'react';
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

interface DesktopProps {
  /** Open windows rendered on top of the wallpaper. */
  children?: ReactNode;
  onNewDisk?: () => void;
  onOpenToday?: () => void;
  onOpenJournal?: () => void;
  onOpenMosaic?: () => void;
  onOpenLibrary?: () => void;
  onOpenSettings?: () => void;
  onOpenTrash?: () => void;
}

/*
 * Wallpaper: hard-stop CSS gradient that approximates the pixel landscape
 * from the wireframe (sky → pink cloud band → white cloud → lavender hills →
 * blue-grey mid → sage meadow). Will be replaced with actual pixel art later.
 */
const WALLPAPER = `linear-gradient(
  to bottom,
  #bdd4ee 0%,
  #bdd4ee 32%,
  #f4e0ee 32%,
  #f4e0ee 36%,
  #d4eaf8 36%,
  #d4eaf8 40%,
  #e8f4fc 40%,
  #e8f4fc 44%,
  #c0b4dc 44%,
  #c0b4dc 64%,
  #b0c4d8 64%,
  #b0c4d8 72%,
  #b0ccaa 72%,
  #b0ccaa 100%
)`;

export function Desktop({
  children,
  onNewDisk,
  onOpenToday,
  onOpenJournal,
  onOpenMosaic,
  onOpenLibrary,
  onOpenSettings,
  onOpenTrash,
}: DesktopProps) {
  return (
    <div style={{ position: 'fixed', inset: 0, display: 'flex', flexDirection: 'column' }}>
      <Menubar />

      {/* Wallpaper surface */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: WALLPAPER }}>

        {/* Left icon column */}
        <div
          style={{
            position: 'absolute',
            top: 12,
            left: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <DesktopIcon
            label="New disk"
            icon={<NewDiskIcon />}
            variant="dashed"
            onClick={onNewDisk}
          />
          <DesktopIcon label="Today.exe" icon={<TodayIcon />} onClick={onOpenToday} />
          <DesktopIcon label="2026.flp" icon={<FloppyIcon />} onClick={onOpenJournal} />
          <DesktopIcon label="Mosaic" icon={<MosaicIcon />} onClick={onOpenMosaic} />
          <DesktopIcon label="Library" icon={<LibraryIcon />} onClick={onOpenLibrary} />
          <DesktopIcon label="Settings" icon={<SettingsIcon />} onClick={onOpenSettings} />
        </div>

        {/* Trash -- bottom right */}
        <div style={{ position: 'absolute', bottom: 12, right: 12 }}>
          <DesktopIcon label="Trash" icon={<TrashIcon />} onClick={onOpenTrash} />
        </div>

        {/* Open windows go here */}
        {children}
      </div>
    </div>
  );
}
