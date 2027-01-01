import { Window } from '../../desktop/Window';

interface Props {
  onClose: () => void;
  style?: React.CSSProperties;
}

export function SettingsWindow({ onClose, style }: Props) {
  return (
    <Window
      title="Settings"
      accentColor="var(--accent-1)"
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
        Settings — coming in M6
      </div>
    </Window>
  );
}
