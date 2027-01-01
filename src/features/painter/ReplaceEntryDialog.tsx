import { ConfirmDialog } from '../../desktop/ConfirmDialog';
import { FloppyIcon } from '../../desktop/icons';

interface ReplaceEntryDialogProps {
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Shown before saving over an entry that has a note. Entries without a note are
 * replaced without asking, so the prompt stays rare enough to be read.
 */
export function ReplaceEntryDialog({
  onConfirm,
  onCancel,
}: ReplaceEntryDialogProps) {
  return (
    <ConfirmDialog
      title="Replace.exe"
      heading="Psst! There’s a note here"
      icon={<FloppyIcon />}
      cancelLabel="keep my old entry and note"
      onConfirm={onConfirm}
      onCancel={onCancel}
    >
      You tucked a little note into this day! If you replace this entry, your
      old colour and note will be gone for good. Press OK to replace it, or X to
      keep it safe and cozy.
    </ConfirmDialog>
  );
}
