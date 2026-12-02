import { Link } from 'react-router-dom';

export function About() {
  return (
    <div className="w-full max-w-5xl mx-auto py-16 px-4 text-white">
      {/* Cabeçalho */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black text-brand-gold mb-4">Sobre a Veritas Theologica</h1>
        <div className="w-24 h-1 bg-brand-gold mx-auto mb-6"></div>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto italic">
          "Conhecereis a verdade, e a verdade vos libertará." — João 8:32
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="text-3xl font-bold text-white mb-6">Nossa Missão</h2>
          <p className="text-gray-400 leading-relaxed mb-4 text-justify">
            A <strong>Veritas Theologica</strong> nasceu do desejo de promover a excelência no estudo das Escrituras Sagradas. Nossa missão é fornecer materiais teológicos profundos, academicamente rigorosos e espiritualmente edificantes, tanto para o estudante iniciante quanto para o líder experiente.
          </p>
          <p className="text-gray-400 leading-relaxed text-justify">
            Acreditamos que a teologia não deve ser apenas um exercício intelectual, mas uma jornada de transformação pessoal. Através de nossos e-books, livros físicos e cursos, buscamos equipar a Igreja para que compreenda e viva a verdade do Evangelho em sua plenitude.
          </p>
        </div>
        <div className="bg-black/40 border border-white/10 p-8 rounded-lg text-center shadow-2xl">
          <div className="w-32 h-32 mx-auto bg-brand-gold/10 rounded-full flex items-center justify-center mb-6">
            <svg className="w-16 h-16 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
          </div>
          <h3 className="text-2xl font-bold text-brand-gold mb-2">Sobre o Autor</h3>
          <h4 className="text-lg text-white mb-4">Mario G. S. Carvalho</h4>
          <p className="text-gray-400 text-sm leading-relaxed text-justify">
            Dedico meu ministério ao ensino e à pesquisa teológica. Meu objetivo é descomplicar conceitos profundos e trazer luz à riqueza do texto bíblico, ajudando as pessoas a verem as Escrituras com uma nova perspectiva. Seja muito bem-vindo à nossa plataforma de estudos.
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