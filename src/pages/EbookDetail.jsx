import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ebooks } from '../data/ebooks';
import { BookScene } from '../components/3d/BookScene';
import { BookPreview } from '../components/3d/BookPreview';
import { ShareButtons } from '../components/ui/ShareButtons';
import { track } from '../lib/metaPixel';

export function EbookDetail() {
  const { id } = useParams();
  const livro = ebooks.find((e) => e.id === id);
  
  const [modalVideoAberto, setModalVideoAberto] = useState(false);
  const [modalPreviewAberto, setModalPreviewAberto] = useState(false);

  useEffect(() => {
    if (livro) {
      track('ViewContent', {
        content_name: livro.titulo,
        content_category: 'livro',
        content_ids: [livro.id],
        content_type: 'product',
      });
    }
  }, [livro]);

  if (!livro) {
    return (
      <div className="text-center pt-32 text-white">
        <h1 className="text-3xl font-bold text-red-500 mb-4">Livro não encontrado!</h1>
        <Link to="/" className="text-brand-gold hover:underline">Voltar para a Home</Link>
      </div>
    );
  }

  const currentUrl = typeof window !== 'undefined' ? window.location.href : `https://mariocervo.github.io/veritas-theologica/livro/${livro.id}`;
  const imagemCapaUrl = `https://mariocervo.github.io/veritas-theologica${livro.capa}`;

  return (
    <div className="w-full flex flex-col items-center pt-6 md:pt-10 px-4 md:px-20 pb-10 md:pb-20 relative">
      
      <Helmet>
        <title>{livro.titulo} - Veritas Theologica</title>
        <meta name="description" content={livro.subtitulo || livro.descricao} />
        <meta property="og:type" content="book" />
        <meta property="og:title" content={livro.titulo} />
        <meta property="og:description" content={livro.subtitulo || livro.descricao} />
        <meta property="og:image" content={imagemCapaUrl} />
        <meta property="og:url" content={currentUrl} />
        <meta property="og:site_name" content="Veritas Theologica" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={livro.titulo} />
        <meta name="twitter:description" content={livro.subtitulo || livro.descricao} />
        <meta name="twitter:image" content={imagemCapaUrl} />
      </Helmet>

      {/* MODAL DE PREVIEW ANIMADO */}
      {modalPreviewAberto && livro.previewPages && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 p-2 md:p-4 overflow-hidden">
          <button onClick={() => setModalPreviewAberto(false)} className="absolute top-4 right-4 md:top-6 md:right-6 text-white text-4xl font-bold hover:text-brand-gold z-10">&times;</button>
          <div className="w-full h-full flex flex-col items-center justify-center mt-10">
            <BookPreview pages={livro.previewPages} />
            <p className="text-gray-400 mt-2 md:mt-4 text-xs md:text-sm absolute bottom-4 md:bottom-6 text-center w-full px-4">Clique nas bordas ou arraste as páginas para folhear o livro</p>
          </div>
        </div>
      )}

      {/* MODAL "POR QUE COMPRAR?" */}
      {modalVideoAberto && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-2 md:p-4">
          <div className="bg-gray-900 border border-brand-gold rounded-lg w-full max-w-4xl overflow-hidden relative shadow-2xl">
            <button onClick={() => setModalVideoAberto(false)} className="absolute top-2 right-4 text-white text-3xl font-bold hover:text-brand-gold z-10">&times;</button>
            <div className="aspect-video w-full">
              <iframe width="100%" height="100%" src={livro.videoApresentacao} title="Por que comprar?" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            </div>
          </div>
        </div>
      )}

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
        <div className="w-full">
          <BookScene coverUrl={livro.capa} />
        </div>

        <div className="text-white text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-black text-brand-gold mb-2 leading-tight">{livro.titulo}</h1>
          <h2 className="text-lg md:text-xl text-gray-300 mb-4 md:mb-6">{livro.subtitulo}</h2>
          <p className="text-base md:text-lg mb-4 md:mb-8">Por <strong>{livro.autor}</strong></p>
          <p className="text-sm md:text-base text-gray-400 mb-6 md:mb-8 leading-relaxed text-justify md:text-left">{livro.descricao}</p>

          <div className="flex flex-col gap-3 md:gap-4 mb-6 md:mb-10">
            <a 
              href={livro.linkEbook} 
              target="_blank" 
              rel="noreferrer" 
              onClick={() => track('InitiateCheckout', { content_name: livro.titulo, content_ids: [livro.id], content_type: 'product' })}
              className="bg-brand-gold text-black font-bold py-3 md:py-4 px-4 md:px-8 rounded text-center text-sm md:text-base hover:bg-yellow-500 transition-colors shadow-lg shadow-brand-gold/20"
            >
              Compre o E-book digital
            </a>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              <button onClick={() => setModalPreviewAberto(true)} className="border border-gray-500 text-gray-300 text-sm md:text-base font-semibold py-2 md:py-3 px-2 md:px-4 rounded text-center hover:border-white hover:text-white transition-colors flex items-center justify-center gap-2">
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                Espiar Conteúdo
              </button>

              <button onClick={() => setModalVideoAberto(true)} className="border-2 border-brand-gold text-brand-gold text-sm md:text-base font-bold py-2 md:py-3 px-2 md:px-4 rounded text-center hover:bg-brand-gold hover:text-black transition-colors flex items-center justify-center gap-2">
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" /></svg>
                Por que comprar?
              </button>
            </div>

            <a 
              href={livro.linkFisico} 
              target="_blank" 
              rel="noreferrer" 
              onClick={() => track('InitiateCheckout', { content_name: livro.titulo, content_ids: [livro.id], content_type: 'product' })}
              className="border border-gray-500 text-gray-300 text-sm md:text-base font-semibold py-2 md:py-3 px-4 md:px-8 rounded text-center hover:border-white hover:text-white transition-colors mt-1 md:mt-2"
            >
              Comprar Livro Físico
            </a>
          </div>

          <div className="border-t border-gray-800 pt-4 md:pt-6">
            <p className="text-xs md:text-sm text-gray-400 mb-2 md:mb-3 uppercase tracking-wider font-bold">Compartilhe esta obra:</p>
            <ShareButtons 
              url={`https://mariocervo.github.io/veritas-theologica/livro/${livro.id}`} 
              title={livro.titulo} 
              text={`Conheça o e-book: ${livro.titulo}`} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}