import { Route, Routes } from 'react-router-dom';
import { DevUI } from './app/DevUI';
import { Desktop } from './desktop/Desktop';

function App() {
  return (
    <Routes>
      <Route path="/dev/ui" element={<DevUI />} />
      <Route path="*" element={<Desktop />} />
    </Routes>
  );
}

export default App;
