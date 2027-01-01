import { Window } from '../../desktop/Window';

interface Props {
  onClose: () => void;
  style?: React.CSSProperties;
}

export function JournalWindow({ onClose, style }: Props) {
  return (
    <Window
      title="2026.flp"
      accentColor="var(--accent-3)"
      onClose={onClose}
      statusBar="0 of 365 days saved"
      style={{ width: 420, ...style }}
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
        Journal window — coming in M4
      </div>
    </Window>
  );
}
