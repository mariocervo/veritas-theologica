import { useParams, Link } from 'react-router-dom';
import { artigos } from '../data/artigos';
import { ShareButtons } from '../components/ui/ShareButtons';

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

  // Previne erro no Node.js (SSG)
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
        
        {/* AQUI ESTÁ A CORREÇÃO: Usando o componente completo */}
        <ShareButtons 
          url={`https://mariocervo.github.io/veritas-theologica/artigos/${artigo.id}`} 
          title={artigo.titulo} 
          text={`Leia este artigo: ${artigo.titulo}`} 
        />
      </div>
    </div>
  );
}