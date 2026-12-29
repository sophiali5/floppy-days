import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the desktop with menubar and icons', () => {
  render(<App />);
  expect(screen.getByRole('menubar', { name: 'Application menu' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Today.exe' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Trash' })).toBeInTheDocument();
});
