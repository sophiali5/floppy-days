import { Window } from '../../desktop/Window';

interface Props {
  onClose: () => void;
  style?: React.CSSProperties;
}

export function MosaicWindow({ onClose, style }: Props) {
  return (
    <Window
      title="Mosaic"
      accentColor="var(--accent-5)"
      onClose={onClose}
      style={{ width: 480, ...style }}
    >
      <div
        style={{
          padding: 24,
          minHeight: 260,
          fontFamily: 'var(--font-body)',
          fontSize: 13,
          color: 'var(--muted)',
        }}
      >
        Mosaic window — coming in M6
      </div>
    </Window>
  );
}
