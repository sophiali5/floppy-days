import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ReplaceEntryDialog } from './ReplaceEntryDialog';

function setup() {
  const onConfirm = vi.fn();
  const onCancel = vi.fn();
  render(<ReplaceEntryDialog onConfirm={onConfirm} onCancel={onCancel} />);
  return { onConfirm, onCancel };
}

test('warns that the existing colour and note will be lost', () => {
  setup();
  const dialog = screen.getByRole('dialog', { name: /there’s a note here/i });
  expect(dialog).toHaveAccessibleDescription(
    /existing colour and note will be lost/
  );
});

test('OK confirms the replacement', async () => {
  const { onConfirm, onCancel } = setup();
  await userEvent.click(screen.getByRole('button', { name: 'OK' }));
  expect(onConfirm).toHaveBeenCalledOnce();
  expect(onCancel).not.toHaveBeenCalled();
});

test('X cancels without replacing', async () => {
  const { onConfirm, onCancel } = setup();
  await userEvent.click(screen.getByRole('button', { name: /^X/ }));
  expect(onCancel).toHaveBeenCalledOnce();
  expect(onConfirm).not.toHaveBeenCalled();
});

test('starts on X, so a stray Enter does not replace the entry', async () => {
  const { onConfirm, onCancel } = setup();
  expect(screen.getByRole('button', { name: /^X/ })).toHaveFocus();
  await userEvent.keyboard('{Enter}');
  expect(onCancel).toHaveBeenCalledOnce();
  expect(onConfirm).not.toHaveBeenCalled();
});

test('Esc cancels', () => {
  const { onConfirm, onCancel } = setup();
  // Browsers turn Esc into a `cancel` event on the dialog; jsdom does not.
  fireEvent(
    screen.getByRole('dialog'),
    new Event('cancel', { cancelable: true })
  );
  expect(onCancel).toHaveBeenCalledOnce();
  expect(onConfirm).not.toHaveBeenCalled();
});
