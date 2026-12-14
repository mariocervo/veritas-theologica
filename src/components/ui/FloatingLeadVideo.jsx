import { useState } from 'react';

export function FloatingLeadVideo() {
  const [isOpen, setIsOpen] = useState(false);
  
  // Link do vídeo de captação (YouTube Embed)
  const VIDEO_URL = "https://www.youtube.com/embed/dQw4w9WgXcQ"; 

  const abrirVideo = () => {
    setIsOpen(true);
    if (typeof window !== 'undefined' && window.Tawk_API && window.Tawk_API.hideWidget) {
      window.Tawk_API.hideWidget();
    }
  };

  const fecharVideo = () => {
    setIsOpen(false);
    if (typeof window !== 'undefined' && window.Tawk_API && window.Tawk_API.showWidget) {
      window.Tawk_API.showWidget();
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-[60]">
      {/* Botão Minimizado */}
      {!isOpen && (
        <button 
          onClick={abrirVideo}
          className="bg-brand-gold text-black p-4 rounded-full shadow-[0_0_20px_rgba(234,179,8,0.5)] flex items-center gap-2 hover:scale-110 transition-transform animate-bounce cursor-pointer"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
          </svg>
          <span className="font-bold hidden md:block pr-2">Assista</span>
        </button>
      )}

      {/* Janela Aberta */}
      {isOpen && (
        <div className="bg-gray-900 border border-brand-gold rounded-lg shadow-2xl w-[300px] md:w-[400px] overflow-hidden relative">
          <button 
            onClick={fecharVideo}
            className="absolute top-2 right-2 bg-black/50 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-500 z-10 cursor-pointer"
          >
            &times;
          </button>
          
          <div className="aspect-video w-full bg-black">
            <iframe 
              width="100%" 
              height="100%" 
              src={VIDEO_URL} 
              title="Vídeo de Captação" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
          
          <div className="p-4 text-center bg-black/60">
            <h3 className="text-white font-bold mb-2 text-sm">Quer receber novidades e descontos?</h3>
            <a 
              href="/veritas-theologica/novidades" 
              className="block w-full bg-brand-gold text-black font-bold py-2 rounded hover:bg-transparent hover:text-brand-gold hover:border hover:border-brand-gold transition-colors text-sm"
            >
              Cadastre seu E-mail
            </a>
          </div>
        </div>
      )}
    </div>
  );
}