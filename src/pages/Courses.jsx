import { cursos } from '../data/cursos';

export function Courses() {
  return (
    <div className="w-full max-w-6xl mx-auto py-16 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-brand-gold mb-4">Cursos de Teologia</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Aprofunde seus conhecimentos com nossos cursos exclusivos. Estude no seu ritmo, com material de qualidade acadêmica.
        </p>
        <div className="w-24 h-1 bg-brand-gold mx-auto mt-6"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {cursos.map((curso) => (
          <div key={curso.id} className="bg-black/40 border border-white/10 rounded-lg overflow-hidden flex flex-col hover:border-brand-gold/50 transition-colors">
            
            {/* Quadrado preto no lugar da imagem de capa do curso */}
            <div className="h-56 bg-black border-b border-white/10 flex items-center justify-center">
              <span className="text-gray-600 text-lg font-semibold uppercase tracking-widest">Em breve</span>
            </div>

            <div className="p-6 flex-grow flex flex-col">
              {/* O título do curso continua dinâmico (Teologia Bíblica Sistemática / Hermenêutica Avançada) */}
              <h2 className="text-2xl font-bold text-white mb-3">{curso.titulo}</h2>
              
              {/* Descrição alterada conforme pedido */}
              <p className="text-gray-400 text-sm mb-6 flex-grow">
                Em breve teremos novidades e lançamentos.
              </p>
              
              {/* Botão desativado */}
              <button 
                disabled
                className="bg-gray-800 text-gray-500 font-bold py-3 px-6 rounded text-center w-full cursor-not-allowed"
              >
                Em Breve
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}