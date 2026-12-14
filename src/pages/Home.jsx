import React from 'react';
import { Link } from 'react-router-dom';
import { BookScene } from '../components/3d/BookScene';
import { FloatingLeadVideo } from '../components/ui/FloatingLeadVideo';
import { Testimonials } from '../components/ui/Testimonials';
import { ebooks } from '../data/ebooks';

class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError(error) { return { hasError: true }; }
  render() {
    if (this.state.hasError) return <div className="text-red-500 text-center p-4 text-sm md:text-base">Erro ao carregar o 3D. Verifique sua conexão.</div>;
    return this.props.children;
  }
}

export function Home() {
  const livroDestaque = ebooks[0];

  return (
    <div className="w-full flex flex-col items-center pt-0">
      
      {/* FRASE ANIMADA (MARQUEE) */}
      <div className="w-full bg-brand-gold text-black py-1.5 md:py-2 overflow-hidden flex whitespace-nowrap mb-6 md:mb-10">
        <div className="animate-marquee flex space-x-4 md:space-x-8 text-xs md:text-sm font-bold uppercase tracking-wider">
          <span>Bem-vindo à Veritas Theologica</span>
          <span>•</span>
          <span>Excelência Acadêmica e Teológica</span>
          <span>•</span>
          <span>Adquira nossos E-books e Livros Físicos</span>
          <span>•</span>
          <span>Me siga nas redes sociais e ganhe descontos!</span>
          <span>•</span>
        </div>
        <div className="animate-marquee flex space-x-4 md:space-x-8 text-xs md:text-sm font-bold uppercase tracking-wider" aria-hidden="true">
          <span>Bem-vindo à Veritas Theologica</span>
          <span>•</span>
          <span>Excelência Acadêmica e Teológica</span>
          <span>•</span>
          <span>Adquira nossos E-books e Livros Físicos</span>
          <span>•</span>
          <span>Me siga nas redes sociais e ganhe descontos!</span>
          <span>•</span>
        </div>
      </div>

      {/* DESTAQUE REDES SOCIAIS */}
      <div className="text-center mb-4 md:mb-8 px-4 relative z-10">
        <p className="text-gray-300 text-xs md:text-base italic mb-2 md:mb-4 bg-black/50 inline-block px-4 py-1 rounded-full backdrop-blur-sm">
          "Me siga nas redes sociais, ganhe descontos e fique por dentro do mundo acadêmico."
        </p>
        <div className="flex justify-center gap-4">
          <a href="https://www.instagram.com/prof.mariogabriel?utm_source=qr&cnvx=MWN5bWczdWh4MXowYg==" target="_blank" rel="noreferrer" className="text-brand-gold hover:text-white transition-colors bg-black/40 p-2 rounded-full backdrop-blur-sm">
            <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </a>
          
          <a href="https://www.facebook.com/share/1J1nBuv6bw/" target="_blank" rel="noreferrer" className="text-brand-gold hover:text-white transition-colors bg-black/40 p-2 rounded-full backdrop-blur-sm">
            <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </a>
        </div>
      </div>

      {/* APRESENTAÇÃO PRINCIPAL */}
      <div className="text-center mb-4 px-4 relative z-20">
        <h1 className="text-3xl md:text-6xl font-black text-brand-gold mb-2 md:mb-4 drop-shadow-lg">
          VERITAS THEOLOGICA
        </h1>
        <p className="text-gray-300 text-sm md:text-lg max-w-2xl mx-auto mb-4 md:mb-6 bg-black/50 p-2 rounded-lg backdrop-blur-sm">
          Explore as Escrituras Sagradas através de uma nova perspectiva. 
          Passe o mouse sobre o livro para interagir.
        </p>
        
        <Link 
          to={`/livro/${livroDestaque.id}`} 
          className="bg-brand-gold text-black font-bold py-2 md:py-3 px-6 md:px-8 text-sm md:text-base rounded hover:bg-yellow-500 transition-colors inline-block mb-6 md:mb-8 relative z-50"
        >
          Ver Detalhes do Livro
        </Link>
      </div>
      
      <ErrorBoundary>
        <BookScene coverUrl={livroDestaque.capa} />
      </ErrorBoundary>

      {/* SEÇÃO DE DEPOIMENTOS E PROVA SOCIAL */}
      <div className="w-full border-t border-white/10 mt-10">
        <Testimonials />
      </div>

      {/* VÍDEO FLUTUANTE DE CAPTAÇÃO */}
      <FloatingLeadVideo />
    </div>
  );
}