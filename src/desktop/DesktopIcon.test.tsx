import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DesktopIcon } from './DesktopIcon';

const DummyIcon = () => <svg aria-hidden="true" />;

test('renders the icon label', () => {
  render(<DesktopIcon label="Today.exe" icon={<DummyIcon />} />);
  expect(screen.getByRole('button', { name: 'Today.exe' })).toBeInTheDocument();
});

test('calls onClick when clicked', async () => {
  const onClick = vi.fn();
  render(
    <DesktopIcon label="Today.exe" icon={<DummyIcon />} onClick={onClick} />
  );
  await userEvent.click(screen.getByRole('button', { name: 'Today.exe' }));
  expect(onClick).toHaveBeenCalledOnce();
});

test('is keyboard activatable with Enter', async () => {
  const onClick = vi.fn();
  render(
    <DesktopIcon label="Today.exe" icon={<DummyIcon />} onClick={onClick} />
  );
  screen.getByRole('button', { name: 'Today.exe' }).focus();
  await userEvent.keyboard('{Enter}');
  expect(onClick).toHaveBeenCalledOnce();
});

test('renders without crashing when onClick is not provided', () => {
  render(<DesktopIcon label="Mosaic" icon={<DummyIcon />} />);
  expect(screen.getByRole('button', { name: 'Mosaic' })).toBeInTheDocument();
});
