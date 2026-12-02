export function VideoSection() {
  // Simulação de dados dos vídeos. No futuro, você pode puxar isso de um arquivo de dados.
  const videos = [
    {
      id: 1,
      titulo: 'Conheça a Veritas Theologica',
      descricao: 'Uma breve introdução sobre a nossa missão de divulgar a excelência teológica.',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Substitua pelo link real
      linkSaibaMais: '/sobre',
      botaoTexto: 'Saiba Mais'
    },
    {
      id: 2,
      titulo: 'Como estudar Teologia',
      descricao: 'Dicas práticas para iniciar seus estudos teológicos com profundidade e organização.',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Substitua pelo link real
      linkSaibaMais: 'https://pay.hotmart.com/COLE_O_LINK_AQUI', // Exemplo de link de curso
      botaoTexto: 'Comprar Curso'
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto py-16 px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-brand-gold mb-4">Vídeos e Apresentações</h2>
        <div className="w-24 h-1 bg-brand-gold mx-auto"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {videos.map((video) => (
          <div key={video.id} className="bg-black/40 border border-white/10 rounded-lg overflow-hidden flex flex-col hover:border-brand-gold/50 transition-colors">
            <div className="aspect-video w-full bg-gray-900">
              <iframe
                width="100%"
                height="100%"
                src={video.videoUrl}
                title={video.titulo}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <h3 className="text-xl font-bold text-white mb-2">{video.titulo}</h3>
              <p className="text-gray-400 text-sm mb-6 flex-grow">{video.descricao}</p>
              <a 
                href={video.linkSaibaMais}
                className="bg-brand-gold text-black font-bold py-2 px-6 rounded text-center hover:bg-yellow-500 transition-colors inline-block w-full"
              >
                {video.botaoTexto}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}