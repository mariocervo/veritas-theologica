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
            <div className="h-56 overflow-hidden">
              <img 
                src={curso.imagem} 
                alt={curso.titulo} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <h2 className="text-2xl font-bold text-white mb-3">{curso.titulo}</h2>
              <p className="text-gray-400 text-sm mb-6 flex-grow">{curso.descricao}</p>
              <a 
                href={curso.linkHotmart}
                target="_blank"
                rel="noreferrer"
                className="bg-brand-gold text-black font-bold py-3 px-6 rounded text-center hover:bg-yellow-500 transition-colors w-full"
              >
                Conhecer o Curso
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}