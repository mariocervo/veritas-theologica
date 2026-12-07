import { Link } from 'react-router-dom';
import { artigos } from '../data/artigos';

export function Articles() {
  return (
    <div className="w-full max-w-6xl mx-auto py-16 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-brand-gold mb-4">Artigos Teológicos</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Reflexões acadêmicas, bíblicas e apologéticas para o seu crescimento espiritual e intelectual.
        </p>
        <div className="w-24 h-1 bg-brand-gold mx-auto mt-6"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {artigos.map((artigo) => (
          <div key={artigo.id} className="bg-black/40 border border-white/10 rounded-lg overflow-hidden flex flex-col hover:border-brand-gold/50 transition-colors group">
            <div className="h-48 overflow-hidden">
              <img 
                /* AQUI ESTÁ A CORREÇÃO: Usando o BASE_URL do Vite para achar a imagem */
                src={artigo.imagem.startsWith('http') ? artigo.imagem : `${import.meta.env.BASE_URL}${artigo.imagem.replace(/^\//, '')}`} 
                alt={artigo.titulo} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <p className="text-xs text-brand-gold font-semibold mb-2">{artigo.data} • Por {artigo.autor}</p>
              <h2 className="text-xl font-bold text-white mb-3 line-clamp-2">{artigo.titulo}</h2>
              <p className="text-gray-400 text-sm mb-6 flex-grow line-clamp-3">{artigo.resumo}</p>
              <Link 
                to={`/artigos/${artigo.id}`}
                className="text-brand-gold font-bold text-sm hover:underline mt-auto flex items-center gap-2"
              >
                Ler Artigo Completo 
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}