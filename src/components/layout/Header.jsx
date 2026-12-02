import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function Header() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { path: '/', label: 'Início' },
    { path: '/cursos', label: 'Cursos de Teologia' },
    { path: '/artigos', label: 'Artigos Teológicos' },
    { path: '/indicacoes', label: 'Indicações de Obras' },
    { path: '/sobre', label: 'Sobre Nós' },
    { path: '/contato', label: 'Contato' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
          <span className="text-xl md:text-2xl font-black tracking-widest text-brand-gold">VERITAS</span>
          <span className="text-xl md:text-2xl font-light tracking-widest text-white">THEOLOGICA</span>
        </Link>

        {/* Navegação Desktop */}
        <nav className="hidden lg:flex gap-6 items-center font-semibold text-xs xl:text-sm">
          {menuItems.map((item) => (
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
          className="lg:hidden text-white focus:outline-none"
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
        <div className="lg:hidden bg-black border-t border-white/10">
          <nav className="flex flex-col px-6 py-4 space-y-4">
            {menuItems.map((item) => (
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