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
            <img 
              src={livro.capa} 
              alt={livro.titulo} 
              className="w-full sm:w-32 h-48 object-cover rounded shadow-lg flex-shrink-0"
            />
            <div className="flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-bold text-white mb-1">{livro.titulo}</h2>
                <p className="text-brand-gold text-sm font-semibold mb-3">{livro.autor}</p>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{livro.comentario}</p>
              </div>
              <a 
                href={livro.link}
                target="_blank"
                rel="noreferrer"
                className="bg-transparent border border-brand-gold text-brand-gold text-sm font-bold py-2 px-4 rounded hover:bg-brand-gold hover:text-black transition-colors inline-block text-center w-full sm:w-auto"
              >
                Onde Comprar
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}