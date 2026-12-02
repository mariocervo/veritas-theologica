import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { SocialFloat } from './components/ui/SocialFloat';

import { Home } from './pages/Home';
import { About } from './pages/About';
import { Articles } from './pages/Articles';
import { ArticleDetail } from './pages/ArticleDetail';
import { Contact } from './pages/Contact';
import { EbookDetail } from './pages/EbookDetail';
import { Courses } from './pages/Courses';
import { Recommendations } from './pages/Recommendations';

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen w-full overflow-x-hidden">
        <Header />
        
        <main className="flex-grow pt-20 w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/artigos" element={<Articles />} />
            
            {/* Rota para o Artigo Individual */}
            <Route path="/artigos/:id" element={<ArticleDetail />} />
            
            <Route path="/contato" element={<Contact />} />
            <Route path="/livro/:id" element={<EbookDetail />} />
            <Route path="/cursos" element={<Courses />} />
            <Route path="/indicacoes" element={<Recommendations />} />
          </Routes>
        </main>

        <Footer />
        <SocialFloat />
      </div>
    </BrowserRouter>
  );
}

export default App;