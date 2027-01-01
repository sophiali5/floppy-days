import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

// App uses Routes, so it must be rendered inside a Router.
function renderApp(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

test('renders the desktop with menubar and icons', () => {
  renderApp();
  expect(
    screen.getByRole('menubar', { name: 'Application menu' })
  ).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Today.exe' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Trash' })).toBeInTheDocument();
});

test('renders the dev UI at /dev/ui', () => {
  renderApp('/dev/ui');
  expect(screen.getByText('/dev/ui')).toBeInTheDocument();
});
