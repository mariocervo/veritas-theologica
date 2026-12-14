import { depoimentos } from '../../data/depoimentos';

export function Testimonials() {
  return (
    <section className="w-full max-w-6xl mx-auto py-16 px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-brand-gold mb-4">
          O Que Estão Dizendo
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          A opinião de quem já estuda e cresce teologicamente com o nosso material.
        </p>
        <div className="w-24 h-1 bg-brand-gold mx-auto mt-6"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {depoimentos.map((dep) => {
          const imageSrc = dep.imagem.startsWith('http')
            ? dep.imagem
            : `${import.meta.env.BASE_URL}${dep.imagem.replace(/^\//, '')}`;

          return (
            <div
              key={dep.id}
              className="bg-black/50 border border-white/10 rounded-lg p-6 flex flex-col justify-between hover:border-brand-gold/60 transition-all duration-300 hover:-translate-y-1 shadow-lg backdrop-blur-sm"
            >
              <div>
                {/* Estrelas */}
                <div className="flex gap-1 text-brand-gold mb-4">
                  {Array.from({ length: dep.estrelas || 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Texto do depoimento */}
                <p className="text-gray-300 italic leading-relaxed mb-6">
                  "{dep.texto}"
                </p>
              </div>

              {/* Autor */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <img
                  src={imageSrc}
                  alt={dep.nome}
                  className="w-12 h-12 rounded-full object-cover border-2 border-brand-gold/50"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <div>
                  <h3 className="font-bold text-white text-sm md:text-base">
                    {dep.nome}
                  </h3>
                  <p className="text-brand-gold text-xs">{dep.cargo}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}