import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Window } from './Window';

test('renders the window title', () => {
  render(<Window title="Today.exe">content</Window>);
  expect(screen.getByText('Today.exe')).toBeInTheDocument();
});

test('renders children inside the window body', () => {
  render(<Window title="Test">hello world</Window>);
  expect(screen.getByText('hello world')).toBeInTheDocument();
});

test('shows close button when onClose is provided', () => {
  render(
    <Window title="Test" onClose={() => {}}>
      content
    </Window>
  );
  expect(
    screen.getByRole('button', { name: 'Close window' })
  ).toBeInTheDocument();
});

test('hides close button when onClose is not provided', () => {
  render(<Window title="Test">content</Window>);
  expect(
    screen.queryByRole('button', { name: 'Close window' })
  ).not.toBeInTheDocument();
});

test('calls onClose when close button is clicked', async () => {
  const onClose = vi.fn();
  render(
    <Window title="Test" onClose={onClose}>
      content
    </Window>
  );
  await userEvent.click(screen.getByRole('button', { name: 'Close window' }));
  expect(onClose).toHaveBeenCalledOnce();
});

test('renders status bar when provided', () => {
  render(
    <Window title="Test" statusBar="3 of 5 coloured">
      content
    </Window>
  );
  expect(screen.getByText('3 of 5 coloured')).toBeInTheDocument();
});

test('omits status bar when not provided', () => {
  render(<Window title="Test">content</Window>);
  expect(screen.queryByText('3 of 5 coloured')).not.toBeInTheDocument();
});
