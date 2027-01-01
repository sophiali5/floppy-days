import {
  useId,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { Window } from './Window';

interface ConfirmDialogProps {
  /** Short text for the title bar. */
  title: string;
  /** The question being asked, shown large in the pixel font. */
  heading: string;
  /** What will happen if the user confirms. */
  children: ReactNode;
  icon?: ReactNode;
  /** Spoken name for the X button, e.g. "keep my previous entry". */
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Modal OK / X prompt. Render it to open it; stop rendering it to close it. */
export function ConfirmDialog({
  title,
  heading,
  children,
  icon,
  cancelLabel,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const headingId = useId();
  const bodyId = useId();

  // A layout effect, so cleanup runs while the dialog is still in the page:
  // close() can then return focus to whatever opened it.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    // Start on the safe choice, so a stray Enter doesn't confirm.
    cancelRef.current?.focus();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={headingId}
      aria-describedby={bodyId}
      // Fired by Esc. The parent decides when to close, so stop the default.
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      className="backdrop:bg-(--ink)/40"
      style={{
        margin: 'auto',
        padding: '0 4px 4px 0', // room for the hard shadow
        width: 'min(360px, calc(100vw - 2rem))',
        background: 'transparent',
        color: 'var(--ink)',
      }}
    >
      <Window
        title={title}
        accentColor="var(--accent-2)"
        style={{ width: '100%' }}
      >
        <div style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            {icon != null && (
              // Icons fill their container, so the size is set here.
              <span
                aria-hidden="true"
                style={{ width: 48, height: 48, flexShrink: 0 }}
              >
                {icon}
              </span>
            )}
            <h2
              id={headingId}
              style={{
                margin: 0,
                fontFamily: 'var(--font-pixel)',
                fontSize: '20px',
                lineHeight: 1.2,
              }}
            >
              {heading}
            </h2>
          </div>

          <div
            id={bodyId}
            style={{
              margin: '1rem 0 1.25rem',
              fontFamily: 'var(--font-body)',
              fontSize: '15px',
              lineHeight: 1.5,
            }}
          >
            {children}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
            }}
          >
            <button
              type="button"
              onClick={onConfirm}
              className={BUTTON_CLASS}
              style={{ ...buttonStyle, background: 'var(--accent-4)' }}
            >
              OK
            </button>
            <button
              ref={cancelRef}
              type="button"
              onClick={onCancel}
              aria-label={`X, ${cancelLabel}`}
              className={BUTTON_CLASS}
              style={{ ...buttonStyle, background: 'var(--accent-2)' }}
            >
              X
            </button>
          </div>
        </div>
      </Window>
    </dialog>
  );
}

// `focus:` rather than `focus-visible:` because focus is moved here by code,
// and mouse users should also see which button Enter will press.
const BUTTON_CLASS =
  'focus:outline-2 focus:outline-dashed focus:outline-offset-4 focus:outline-(--ink)';

const buttonStyle: CSSProperties = {
  minWidth: '88px',
  minHeight: '44px',
  border: 'var(--border)',
  boxShadow: 'var(--shadow)',
  borderRadius: 'var(--radius)',
  fontFamily: 'var(--font-pixel)',
  fontSize: '18px',
  color: 'var(--ink)',
  cursor: 'pointer',
};
