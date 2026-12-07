import { BrowserRouter } from 'react-router-dom';
import AppLayout from './AppLayout'; // <-- CORRIGIDO AQUI (sem chaves)

function App() {
  return (
    <BrowserRouter basename="/veritas-theologica">
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;