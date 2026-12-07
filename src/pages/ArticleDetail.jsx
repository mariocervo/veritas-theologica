import { useParams, Link } from 'react-router-dom';
import { artigos } from '../data/artigos';

export function ArticleDetail() {
  const { id } = useParams();
  const artigo = artigos.find((a) => a.id === id);

  if (!artigo) {
    return (
      <div className="text-center pt-32 text-white">
        <h1 className="text-3xl font-bold text-red-500 mb-4">Artigo não encontrado!</h1>
        <Link to="/artigos" className="text-brand-gold hover:underline">Voltar para a lista de artigos</Link>
      </div>
    );
  }

  // Previne erro de window is not defined no Node.js (SSG)
  const currentUrl = typeof window !== 'undefined' ? window.location.href : `https://mariocervo.github.io/veritas-theologica/artigos/${artigo.id}`;

  return (
    <div className="w-full max-w-3xl mx-auto py-16 px-4 text-white">
      {/* Cabeçalho do Artigo */}
      <div className="mb-10 text-center">
        <Link to="/artigos" className="text-brand-gold text-sm font-semibold hover:underline mb-6 inline-block">
          &larr; Voltar para Artigos
        </Link>
        <h1 className="text-3xl md:text-5xl font-black mb-4 leading-tight">{artigo.titulo}</h1>
        <p className="text-gray-400 text-sm">
          Escrito por <strong className="text-white">{artigo.autor}</strong> em {artigo.data}
        </p>
      </div>

      {/* Imagem de Destaque */}
      <img 
        /* AQUI ESTÁ A CORREÇÃO: Usando o BASE_URL do Vite */
        src={artigo.imagem.startsWith('http') ? artigo.imagem : `${import.meta.env.BASE_URL}${artigo.imagem.replace(/^\//, '')}`} 
        alt={artigo.titulo} 
        className="w-full h-64 md:h-96 object-cover rounded-lg mb-10 shadow-lg"
      />

      {/* Conteúdo do Artigo */}
      <div className="prose prose-invert prose-brand max-w-none text-gray-300 leading-relaxed text-lg whitespace-pre-line">
        {artigo.conteudo}
      </div>

      {/* Rodapé do Artigo (Compartilhamento) */}
      <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-400 text-sm">Gostou deste conteúdo? Compartilhe com seus amigos!</p>
        <div className="flex gap-3">
          <a 
            href={`https://api.whatsapp.com/send?text=Leia este artigo: ${encodeURIComponent(artigo.titulo)} - ${currentUrl}`}
            target="_blank" rel="noreferrer"
            className="bg-green-600 hover:bg-green-500 p-2 rounded text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
          </a>
          <a 
            href={`https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`}
            target="_blank" rel="noreferrer"
            className="bg-blue-600 hover:bg-blue-500 p-2 rounded text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </a>
        </div>
      </div>
    </div>
  );
}