import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function Header() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSeminadOpen, setIsSeminadOpen] = useState(false);

  const menuItems = [
    { path: '/', label: 'Início' },
    { path: '/sobre', label: 'Sobre Nós' },
    { path: '/cursos', label: 'Teologia EAD - Prof. Mario' },
    { path: '/artigos', label: 'Artigos Teológicos' },
    { path: '/indicacoes', label: 'Indicações de Obras' },
    { path: '/contato', label: 'Contato' },
    { path: '/novidades', label: 'Novidades' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2" onClick={() => { setIsMenuOpen(false); setIsSeminadOpen(false); }}>
          <span className="text-xl md:text-2xl font-black tracking-widest text-brand-gold">VERITAS</span>
          <span className="text-xl md:text-2xl font-light tracking-widest text-white">THEOLOGICA</span>
        </Link>

        {/* Navegação Desktop */}
        <nav className="hidden lg:flex gap-3 xl:gap-5 items-center font-semibold text-xs xl:text-sm">
          
          {/* 1. Renderiza os 3 primeiros botões */}
          {menuItems.slice(0, 3).map((item) => (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`transition-colors hover:text-brand-gold ${
                location.pathname === item.path ? 'text-brand-gold' : 'text-gray-300'
              }`}
            >
              {item.label}
            </Link>
          ))}

          {/* 2. Dropdown SEMINAD (Desktop) */}
          <div 
            className="relative group"
            onMouseEnter={() => setIsSeminadOpen(true)}
            onMouseLeave={() => setIsSeminadOpen(false)}
          >
            <button className="text-gray-300 hover:text-brand-gold transition-colors flex items-center gap-1 py-2 text-left">
              Teologia presencial SEMINAD
              <svg className={`w-3 h-3 transition-transform ${isSeminadOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
            </button>

            {isSeminadOpen && (
              <div className="absolute top-full right-0 mt-0 w-80 bg-gray-900 border border-white/10 rounded-lg shadow-2xl overflow-hidden z-50">
                {/* 1º Bloco: Sobre o Curso */}
                <div className="p-3 border-b border-white/10">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 px-2">Sobre o Curso</p>
                  <a href="https://seminad.com.br/teologia" target="_blank" rel="noreferrer" className="block px-4 py-2 text-sm text-gray-300 hover:bg-brand-gold hover:text-black rounded transition-colors">
                    Bacharelado livre em teologia pelo SEMINAD São José do Rio Preto
                  </a>
                  <a href="https://www.youtube.com/watch?v=mqHAVAn5pMs&t=186s" target="_blank" rel="noreferrer" className="block px-4 py-2 text-sm text-gray-300 hover:bg-brand-gold hover:text-black rounded transition-colors">
                    O que é o SEMINAD?
                  </a>
                </div>

                {/* 2º Bloco: Redes Sociais */}
                <div className="p-3 border-b border-white/10">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 px-2">Redes Sociais</p>
                  <a href="https://www.instagram.com/seminadinternacional?utm_source=ig_web_button_share_sheet&lqvp=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer" className="block px-4 py-2 text-sm text-gray-300 hover:bg-brand-gold hover:text-black rounded transition-colors">Instagram</a>
                  <a href="https://wa.me/5517991266841" target="_blank" rel="noreferrer" className="block px-4 py-2 text-sm text-gray-300 hover:bg-brand-gold hover:text-black rounded transition-colors">WhatsApp</a>
                </div>
                
                {/* 3º Bloco: Cupom */}
                <div className="p-3">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 px-2">Cupom de Desconto</p>
                  <Link to="/contato?tab=cupom" className="block px-4 py-2 text-sm text-brand-gold hover:bg-brand-gold hover:text-black rounded transition-colors font-bold">
                    Inscreva-se e garanta o seu
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 3. Renderiza os botões restantes */}
          {menuItems.slice(3).map((item) => (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`transition-colors hover:text-brand-gold ${
                location.pathname === item.path ? 'text-brand-gold' : 'text-gray-300'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Botão Mobile (Hambúrguer) */}
        <button 
          className="lg:hidden text-white focus:outline-none cursor-pointer"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Menu Mobile Dropdown */}
      {isMenuOpen && (
        <div className="lg:hidden bg-black border-t border-white/10 max-h-[80vh] overflow-y-auto">
          <nav className="flex flex-col px-6 py-4 space-y-4">
            
            {menuItems.slice(0, 3).map((item) => (
              <Link 
                key={item.path} 
                to={item.path} 
                onClick={() => setIsMenuOpen(false)}
                className={`text-sm font-semibold ${
                  location.pathname === item.path ? 'text-brand-gold' : 'text-gray-300'
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Mobile SEMINAD Dropdown */}
            <div className="flex flex-col">
              <button 
                onClick={() => setIsSeminadOpen(!isSeminadOpen)}
                className="text-sm font-semibold text-gray-300 flex items-center justify-between w-full text-left cursor-pointer"
              >
                Teologia presencial SEMINAD
                <svg className={`w-4 h-4 transition-transform ${isSeminadOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </button>
              
              {isSeminadOpen && (
                <div className="mt-2 pl-4 flex flex-col space-y-3 border-l border-white/20">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Sobre o Curso</p>
                  <a href="https://seminad.com.br/teologia" target="_blank" rel="noreferrer" className="text-sm text-gray-400 hover:text-brand-gold">Bacharelado livre em teologia pelo SEMINAD São José do Rio Preto</a>
                  <a href="https://www.youtube.com/watch?v=mqHAVAn5pMs&t=186s" target="_blank" rel="noreferrer" className="text-sm text-gray-400 hover:text-brand-gold">O que é o SEMINAD?</a>

                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mt-2">Redes Sociais</p>
                  <a href="https://www.instagram.com/seminadinternacional?utm_source=ig_web_button_share_sheet&lqvp=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer" className="text-sm text-gray-400 hover:text-brand-gold">Instagram</a>
                  <a href="https://wa.me/5517991266841" target="_blank" rel="noreferrer" className="text-sm text-gray-400 hover:text-brand-gold">WhatsApp</a>

                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mt-2">Cupom de Desconto</p>
                  <Link to="/contato?tab=cupom" onClick={() => setIsMenuOpen(false)} className="text-sm text-brand-gold font-bold hover:text-white">Inscreva-se e garanta o seu</Link>
                </div>
              )}
            </div>

            {menuItems.slice(3).map((item) => (
              <Link 
                key={item.path} 
                to={item.path} 
                onClick={() => setIsMenuOpen(false)}
                className={`text-sm font-semibold ${
                  location.pathname === item.path ? 'text-brand-gold' : 'text-gray-300'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}