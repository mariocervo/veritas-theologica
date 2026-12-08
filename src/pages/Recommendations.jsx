import { indicacoes } from '../data/indicacoes';
import { ShareButtons } from '../components/ui/ShareButtons';

export function Recommendations() {
  return (
    <div className="w-full max-w-6xl mx-auto py-16 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-brand-gold mb-4">Indicações de Obras</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Livros que todo estudante de teologia deveria ler. Recomendações selecionadas para aprofundar seu conhecimento.
        </p>
        <div className="w-24 h-1 bg-brand-gold mx-auto mt-6"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {indicacoes.map((livro) => {
          // SEGURANÇA: Garante que a imagem existe antes de tentar ler o caminho
          const imagemSegura = livro.imagem 
            ? (livro.imagem.startsWith('http') ? livro.imagem : `${import.meta.env.BASE_URL}${livro.imagem.replace(/^\//, '')}`)
            : 'https://mariocervo.github.io/veritas-theologica/images/indicacao-capa.jpg'; // Imagem padrão se falhar

          return (
            <div key={livro.id || Math.random()} className="bg-black/40 border border-white/10 rounded-lg p-6 flex flex-col sm:flex-row gap-6 hover:border-brand-gold/50 transition-colors">
              
              {/* Imagem da Obra */}
              <div className="w-full sm:w-32 h-48 bg-gray-900 border border-white/5 rounded shadow-lg flex-shrink-0 overflow-hidden">
                <img 
                  src={imagemSegura} 
                  alt={livro.titulo || 'Indicação de Obra'} 
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between flex-grow">
                <div>
                  <h2 className="text-xl font-bold text-white mb-1">{livro.titulo || 'Título Indisponível'}</h2>
                  <p className="text-brand-gold text-sm font-semibold mb-3">{livro.autor || 'Autor Desconhecido'}</p>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{livro.comentario || 'Nenhum comentário adicionado ainda.'}</p>
                </div>
                
                <div className="flex flex-col gap-3 mt-auto">
                  <a 
                    href={livro.link || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-transparent border border-brand-gold text-brand-gold text-sm font-bold py-2 px-4 rounded hover:bg-brand-gold hover:text-black transition-colors inline-block text-center w-full sm:w-auto"
                  >
                    Onde Comprar
                  </a>
                  
                  {/* Compartilhamento */}
                  <div className="pt-3 border-t border-white/10 flex justify-between items-center">
                    <span className="text-xs text-gray-500 uppercase font-bold">Compartilhar:</span>
                    <ShareButtons 
                      url={`https://mariocervo.github.io/veritas-theologica/indicacoes`} 
                      title={livro.titulo || 'Indicação de Obra'} 
                      text={`Confira esta indicação de obra: ${livro.titulo || 'Livro'}`} 
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}