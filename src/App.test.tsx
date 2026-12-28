import { render, screen } from '@testing-library/react';
import App from './App';

test('renders theme demo with toggle button', () => {
  render(<App />);
  expect(screen.getByText('Hello Floppy Days')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /switch to/i })).toBeInTheDocument();
});
