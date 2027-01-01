import { Window } from '../../desktop/Window';

interface Props {
  onClose: () => void;
  style?: React.CSSProperties;
}

export function TrashWindow({ onClose, style }: Props) {
  return (
    <Window
      title="Trash"
      accentColor="var(--accent-2)"
      onClose={onClose}
      style={{ width: 300, ...style }}
    >
      <div
        style={{
          padding: 24,
          minHeight: 200,
          fontFamily: 'var(--font-body)',
          fontSize: 13,
          color: 'var(--muted)',
        }}
      >
        Archived trackers — coming in M4
      </div>
    </Window>
  );
}
