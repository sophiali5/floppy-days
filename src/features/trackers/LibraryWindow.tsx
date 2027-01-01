import { Window } from '../../desktop/Window';

interface Props {
  onClose: () => void;
  style?: React.CSSProperties;
}

export function LibraryWindow({ onClose, style }: Props) {
  return (
    <Window
      title="Library"
      accentColor="var(--accent-4)"
      onClose={onClose}
      style={{ width: 360, ...style }}
    >
      <div
        style={{
          padding: 24,
          minHeight: 220,
          fontFamily: 'var(--font-body)',
          fontSize: 13,
          color: 'var(--muted)',
        }}
      >
        Preset library — coming in M4
      </div>
    </Window>
  );
}
