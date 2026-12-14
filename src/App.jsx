import { BrowserRouter } from 'react-router-dom';
import AppLayout from './AppLayout';
import { MetaPixelPageView } from './components/analytics/MetaPixelPageView';

function App() {
  return (
    <BrowserRouter basename="/veritas-theologica">
      <MetaPixelPageView />
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;