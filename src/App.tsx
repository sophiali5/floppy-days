import { DevUI } from './app/DevUI';

function App() {
  if (window.location.pathname === '/dev/ui') {
    return <DevUI />;
  }

  return (
    <main style={{ fontFamily: 'var(--font-body)', color: 'var(--ink)', padding: '2rem' }}>
      <h1 style={{ fontFamily: 'var(--font-pixel)' }}>Hello Floppy Days</h1>
    </main>
  );
}

export default App;
