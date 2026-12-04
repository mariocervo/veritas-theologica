import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async'; // <-- NOVA IMPORTAÇÃO
import { ebooks } from '../data/ebooks';
import { BookScene } from '../components/3d/BookScene';
import { BookPreview } from '../components/3d/BookPreview';

export function EbookDetail() {
  const { id } = useParams();
  const livro = ebooks.find((e) => e.id === id);
  
  const [modalVideoAberto, setModalVideoAberto] = useState(false);
  const [modalPreviewAberto, setModalPreviewAberto] = useState(false);

  if (!livro) {
    return (
      <div className="text-center pt-32 text-white">
        <h1 className="text-3xl font-bold text-red-500 mb-4">Livro não encontrado!</h1>
        <Link to="/" className="text-brand-gold hover:underline">Voltar para a Home</Link>
      </div>
    );
  }

  const currentUrl = window.location.href;
  const mensagemCompartilhar = encodeURIComponent(`Conheça o e-book "${livro.titulo}" de ${livro.autor}, publicado pela Veritas Theologica.`);
  const tituloCompartilhar = encodeURIComponent(`${livro.titulo} - Veritas Theologica`);

  // URL ABSOLUTA para a imagem (essencial para o WhatsApp)
  const imagemCapaUrl = `https://mariocervo.github.io/veritas-theologica${livro.capa}`;

  return (
    <div className="w-full flex flex-col items-center pt-6 md:pt-10 px-4 md:px-20 pb-10 md:pb-20 relative">
      
      {/* --- INÍCIO DAS METATAGS DINÂMICAS --- */}
      <Helmet>
        <title>{livro.titulo} - Veritas Theologica</title>
        <meta name="description" content={livro.subtitulo || livro.descricao} />
        
        {/* Open Graph (Facebook, WhatsApp, LinkedIn) */}
        <meta property="og:type" content="book" />
        <meta property="og:title" content={livro.titulo} />
        <meta property="og:description" content={livro.subtitulo || livro.descricao} />
        <meta property="og:image" content={imagemCapaUrl} />
        <meta property="og:url" content={currentUrl} />
        <meta property="og:site_name" content="Veritas Theologica" />

        {/* Twitter Card (X) */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={livro.titulo} />
        <meta name="twitter:description" content={livro.subtitulo || livro.descricao} />
        <meta name="twitter:image" content={imagemCapaUrl} />
      </Helmet>
      {/* --- FIM DAS METATAGS --- */}

      {/* MODAL DE PREVIEW ANIMADO */}
      {modalPreviewAberto && livro.previewPages && (
        // ... (todo o seu código do modal permanece IGUAL)
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 p-2 md:p-4 overflow-hidden">
          <button 
            onClick={() => setModalPreviewAberto(false)}
            className="absolute top-4 right-4 md:top-6 md:right-6 text-white text-4xl font-bold hover:text-brand-gold z-10"
          >
            &times;
          </button>
          
          <div className="w-full h-full flex flex-col items-center justify-center mt-10">
            <BookPreview pages={livro.previewPages} />
            <p className="text-gray-400 mt-2 md:mt-4 text-xs md:text-sm absolute bottom-4 md:bottom-6 text-center w-full px-4">
              Clique nas bordas ou arraste as páginas para folhear o livro
            </p>
          </div>
        </div>
      )}

      {/* MODAL "POR QUE COMPRAR?" */}
      {modalVideoAberto && (
        // ... (todo o seu código do modal permanece IGUAL)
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
        
        {/* O Livro 3D */}
        <div className="w-full">
          <BookScene coverUrl={livro.capa} />
        </div>

        {/* Informações e Ações */}
        <div className="text-white text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-black text-brand-gold mb-2 leading-tight">{livro.titulo}</h1>
          <h2 className="text-lg md:text-xl text-gray-300 mb-4 md:mb-6">{livro.subtitulo}</h2>
          <p className="text-base md:text-lg mb-4 md:mb-8">Por <strong>{livro.autor}</strong></p>
          <p className="text-sm md:text-base text-gray-400 mb-6 md:mb-8 leading-relaxed text-justify md:text-left">{livro.descricao}</p>

          {/* BOTÕES DE AÇÃO */}
          <div className="flex flex-col gap-3 md:gap-4 mb-6 md:mb-10">
            <a href={livro.linkEbook} target="_blank" rel="noreferrer" className="bg-brand-gold text-black font-bold py-3 md:py-4 px-4 md:px-8 rounded text-center text-sm md:text-base hover:bg-yellow-500 transition-colors shadow-lg shadow-brand-gold/20">
              Compre o E-book digital
            </a>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              <button 
                onClick={() => setModalPreviewAberto(true)}
                className="border border-gray-500 text-gray-300 text-sm md:text-base font-semibold py-2 md:py-3 px-2 md:px-4 rounded text-center hover:border-white hover:text-white transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                Espiar Conteúdo
              </button>

              <button 
                onClick={() => setModalVideoAberto(true)}
                className="border-2 border-brand-gold text-brand-gold text-sm md:text-base font-bold py-2 md:py-3 px-2 md:px-4 rounded text-center hover:bg-brand-gold hover:text-black transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" /></svg>
                Por que comprar?
              </button>
            </div>

            <a href={livro.linkFisico} target="_blank" rel="noreferrer" className="border border-gray-500 text-gray-300 text-sm md:text-base font-semibold py-2 md:py-3 px-4 md:px-8 rounded text-center hover:border-white hover:text-white transition-colors mt-1 md:mt-2">
              Comprar Livro Físico
            </a>
          </div>

          {/* COMPARTILHAMENTO */}
          <div className="border-t border-gray-800 pt-4 md:pt-6">
            <p className="text-xs md:text-sm text-gray-400 mb-2 md:mb-3 uppercase tracking-wider font-bold">Compartilhe esta obra:</p>
            <div className="flex justify-center md:justify-start gap-3">
              <a href={`https://api.whatsapp.com/send?text=${mensagemCompartilhar}%20${currentUrl}`} target="_blank" rel="noreferrer" className="bg-green-600 hover:bg-green-500 p-2 md:p-3 rounded-full text-white transition-colors" title="WhatsApp">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              </a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`} target="_blank" rel="noreferrer" className="bg-blue-600 hover:bg-blue-500 p-2 md:p-3 rounded-full text-white transition-colors" title="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href={`https://t.me/share/url?url=${currentUrl}&text=${mensagemCompartilhar}`} target="_blank" rel="noreferrer" className="bg-sky-500 hover:bg-sky-400 p-2 md:p-3 rounded-full text-white transition-colors" title="Telegram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
              </a>
              <a href={`mailto:?subject=${tituloCompartilhar}&body=${mensagemCompartilhar}%20${currentUrl}`} className="bg-gray-600 hover:bg-gray-500 p-2 md:p-3 rounded-full text-white transition-colors" title="E-mail">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" /><path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" /></svg>
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}