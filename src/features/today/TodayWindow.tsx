import { Window } from '../../desktop/Window';

interface Props {
  onClose: () => void;
  style?: React.CSSProperties;
}

export function TodayWindow({ onClose, style }: Props) {
  return (
    <Window
      title="Today.exe"
      accentColor="var(--accent-2)"
      onClose={onClose}
      style={{ width: 320, ...style }}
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
        Today window — coming in M5
      </div>
    </Window>
  );
}
