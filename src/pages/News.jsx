
export function News() {
  return (
    <div className="w-full max-w-4xl mx-auto py-16 px-4 text-white">

      {/* Cabeçalho */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-brand-gold mb-4">
          Novidades
        </h1>

        <p className="text-gray-400 max-w-2xl mx-auto">
          Fique por dentro dos descontos e novidades.
          Cadastre seu e-mail abaixo.
        </p>

        <div className="w-24 h-1 bg-brand-gold mx-auto mt-6"></div>
      </div>

      {/* Formulário Google Forms */}
      <div className="bg-white rounded-xl overflow-hidden shadow-2xl">

        <iframe
          src="https://docs.google.com/forms/d/e/1FAIpQLSeGu5dglvUzUa5bZ2Orqz7uSigq3VkPuW-oU8AXnRmeR6ttZg/viewform?embedded=true"
          width="100%"
          height="650"
          title="Formulário de cadastro de novidades"
          className="w-full border-0"
          loading="lazy"
        >
          Carregando…
        </iframe>

      </div>
    </div>
  );
}
