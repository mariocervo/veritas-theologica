import { useState, useEffect } from 'react';
import { cursos } from '../data/cursos';
import { ShareButtons } from '../components/ui/ShareButtons';
import { track } from '../lib/metaPixel';

export function Courses() {
  const [cursoSelecionado, setCursoSelecionado] = useState(null);

  useEffect(() => {
    if (cursoSelecionado) {
      track('ViewContent', {
        content_name: cursoSelecionado.titulo,
        content_category: 'curso',
        content_ids: [cursoSelecionado.id],
        content_type: 'product',
      });
    }
  }, [cursoSelecionado]);

  return (
    <div className="w-full max-w-6xl mx-auto py-16 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-brand-gold mb-4">Cursos de Teologia</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Aprofunde seus conhecimentos com nossos cursos exclusivos. Assista à apresentação e garanta sua vaga.
        </p>
        <div className="w-24 h-1 bg-brand-gold mx-auto mt-6"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {cursos.map((curso) => (
          <div key={curso.id} className="bg-black/40 border border-white/10 rounded-lg overflow-hidden flex flex-col hover:border-brand-gold/50 transition-colors group">
            
            <div 
              className="h-56 overflow-hidden relative cursor-pointer" 
              onClick={() => setCursoSelecionado(curso)}
            >
              <img 
                src={curso.imagem.startsWith('http') ? curso.imagem : `${import.meta.env.BASE_URL}${curso.imagem.replace(/^\//, '')}`} 
                alt={curso.titulo} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-brand-gold text-black p-4 rounded-full shadow-lg">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" /></svg>
                </div>
              </div>
            </div>

            <div className="p-6 flex-grow flex flex-col">
              <h2 className="text-2xl font-bold text-white mb-3">{curso.titulo}</h2>
              <p className="text-gray-400 text-sm mb-6 flex-grow">{curso.descricao}</p>
              
              <button 
                onClick={() => setCursoSelecionado(curso)}
                className="bg-transparent border border-brand-gold text-brand-gold font-bold py-3 px-6 rounded text-center hover:bg-brand-gold hover:text-black transition-colors w-full cursor-pointer"
              >
                Assistir Apresentação
              </button>

              <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
                <span className="text-xs text-gray-500 uppercase font-bold">Compartilhar:</span>
                <ShareButtons 
                  url={`https://mariocervo.github.io/veritas-theologica/cursos`} 
                  title={curso.titulo} 
                  text={`Conheça o curso: ${curso.titulo}`} 
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {cursoSelecionado && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4">
          <div className="bg-gray-900 border border-brand-gold rounded-lg w-full max-w-4xl overflow-hidden relative shadow-2xl flex flex-col">
            <button 
              onClick={() => setCursoSelecionado(null)}
              className="absolute top-2 right-4 text-white text-3xl font-bold hover:text-brand-gold z-10 cursor-pointer"
            >
              &times;
            </button>
            
            <div className="aspect-video w-full bg-black">
              <iframe 
                width="100%" 
                height="100%" 
                src={cursoSelecionado.videoUrl} 
                title={cursoSelecionado.titulo} 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>

            <div className="p-6 md:p-8 bg-gray-900 border-t border-gray-800 text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{cursoSelecionado.titulo}</h3>
              <p className="text-gray-400 mb-6 text-sm md:text-base">Gostou da apresentação? Garanta sua vaga agora mesmo com condição especial.</p>
              <a 
                href={cursoSelecionado.linkHotmart} 
                target="_blank" 
                rel="noreferrer"
                onClick={() => track('InitiateCheckout', { content_name: cursoSelecionado.titulo, content_ids: [cursoSelecionado.id], content_type: 'product' })}
                className="inline-block bg-brand-gold text-black font-black text-lg py-4 px-12 rounded hover:bg-yellow-500 transition-transform hover:scale-105 shadow-[0_0_20px_rgba(234,179,8,0.4)]"
              >
                Inscreva-se na Hotmart
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}