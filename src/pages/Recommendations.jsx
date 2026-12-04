import { indicacoes } from '../data/indicacoes';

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
        {indicacoes.map((livro) => (
          <div key={livro.id} className="bg-black/40 border border-white/10 rounded-lg p-6 flex flex-col sm:flex-row gap-6 hover:border-brand-gold/50 transition-colors">
            
            {/* Quadrado preto no lugar da imagem */}
            <div className="w-full sm:w-32 h-48 bg-black border border-white/5 rounded shadow-lg flex-shrink-0 flex items-center justify-center">
              <span className="text-gray-600 text-sm font-semibold uppercase">Em breve</span>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                {/* Título e Descrição alterados */}
                <h2 className="text-xl font-bold text-white mb-1">Em breve</h2>
                <p className="text-brand-gold text-sm font-semibold mb-3">Em breve</p>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">Novas indicações de obras estarão disponíveis em breve.</p>
              </div>
              
              {/* Botão desativado para não levar a link nenhum */}
              <button 
                disabled
                className="bg-transparent border border-gray-600 text-gray-500 text-sm font-bold py-2 px-4 rounded cursor-not-allowed inline-block text-center w-full sm:w-auto"
              >
                Aguarde
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}