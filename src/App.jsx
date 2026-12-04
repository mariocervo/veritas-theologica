import { BrowserRouter } from 'react-router-dom';
import { AppLayout } from './AppLayout';

function App() {
  return (
    <BrowserRouter basename="/veritas-theologica">
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;