import { DevUI } from './app/DevUI';
import { Desktop } from './desktop/Desktop';

function App() {
  if (window.location.pathname === '/dev/ui') {
    return <DevUI />;
  }

  return <Desktop />;
}

export default App;
