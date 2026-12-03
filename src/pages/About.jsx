import { Link } from 'react-router-dom';

export function About() {
  return (
    <div className="w-full max-w-6xl mx-auto py-16 px-4 text-white">
      {/* Cabeçalho */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black text-brand-gold mb-4">Sobre a Veritas Theologica</h1>
        <div className="w-24 h-1 bg-brand-gold mx-auto mb-6"></div>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto italic">
          "Conhecereis a verdade, e a verdade vos libertará." — João 8:32
        </p>
      </div>

      {/* Bloco Sobre o Autor com Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start mb-16">
        
        {/* Lado Esquerdo: Foto com Efeito de Brilho */}
        <div className="md:col-span-4 flex justify-center md:justify-start">
          <div className="relative group w-64 h-64 md:w-80 md:h-80">
            {/* O brilho dourado (Aura) - Fica invisível, e aparece no hover */}
            <div className="absolute inset-0 bg-brand-gold rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
            
            {/* A Foto */}
            <img 
              src="/veritas-theologica/images/autor.jpg" 
              alt="Mario Gabriel Spineti de Carvalho" 
              className="relative z-10 w-full h-full object-cover rounded-full border-4 border-gray-700 transition-all duration-500 group-hover:border-brand-gold group-hover:scale-105 shadow-xl"
            />
          </div>
        </div>

        {/* Lado Direito: Textos */}
        <div className="md:col-span-8 text-gray-300 leading-relaxed text-justify md:text-left">
          <h2 className="text-3xl font-bold text-white mb-2">Sobre o Autor</h2>
          <h3 className="text-2xl font-semibold text-brand-gold mb-6">Mario Gabriel Spineti de Carvalho</h3>
          
          <p className="mb-4">
            Mario Gabriel Spineti de Carvalho, 29 anos, é casado, bacharel em Teologia pelo SEMINAD (Seminário Teológico das Assembleias de Deus) e formando em Técnico de Enfermagem pela UNITERP.
          </p>
          
          <p className="mb-8">
            Diácono na Assembleia de Deus Ministério do Belém, em São José do Rio Preto (SP), atua como professor de Teologia Sistemática Pentecostal e coordenador de turma no SEMINAD. Também é criador de conteúdo digital, levando ensino bíblico e teológico a quem deseja crescer no conhecimento da Palavra.
          </p>

          <h4 className="text-xl font-bold text-white mb-3 border-b border-gray-800 pb-2">Convicções Teológicas</h4>
          <p className="mb-4">
            Cristão protestante e pentecostal clássico, Mario reconhece a importância do mover da Rua Azusa, mas entende o Pentecostes como um evento contínuo na história, presente desde o Antigo Testamento e manifesto no Novo.
          </p>
          
          <p className="mb-4">
            Sua compreensão do batismo no Espírito Santo vai além da glossolalia e da xenolalia: a evidência suprema é a transformação de caráter, expressa no Fruto do Espírito (Gálatas 5:22-23).
          </p>
          
          <p className="mb-8">
            Defensor do continuísmo carismático, crê que o Espírito Santo sempre atuou e continua atuando na vida da Igreja e de cada crente, não apenas por meio dos dons, mas em toda a sua presença e ação.
          </p>

          <h4 className="text-xl font-bold text-white mb-3 border-b border-gray-800 pb-2">Propósito</h4>
          <p className="mb-4">
            Seus livros e artigos unem rigor acadêmico e sensibilidade pastoral, com linguagem didática e acessível, para edificar a Igreja e aprofundar a fé de seus leitores.
          </p>
        </div>
      </div>

      <div className="text-center mt-12">
        <Link to="/" className="bg-brand-gold text-black font-bold py-3 px-8 rounded hover:bg-yellow-500 transition-colors inline-block">
          Explorar Nossos Livros
        </Link>
      </div>
    </div>
  );
}