import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

export function Contact() {
  const [searchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');

  // Estado para controlar qual aba está ativa
  const [activeTab, setActiveTab] = useState(tabParam === 'cupom' ? 'cupom' : 'contato');
  const [status, setStatus] = useState('');

  // Atualiza a aba se o parâmetro da URL mudar
  useEffect(() => {
    if (tabParam === 'cupom') setActiveTab('cupom');
  }, [tabParam]);

  // Mapeamento dos endpoints do Formspree
  const formspreeUrls = {
    contato: "https://formspree.io/f/mbgonbbj",
    sugestao: "https://formspree.io/f/mzegzzkp",
    reclamacao: "https://formspree.io/f/mpprwwop",
    cupom: "https://formspree.io/f/mkjbolgr" // <-- NOVO ID AQUI
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('enviando');
    
    const formData = new FormData(e.target);
    
    try {
      const response = await fetch(formspreeUrls[activeTab], {
        method: "POST",
        body: formData,
        headers: { 'Accept': 'application/json' }
      });
      
      if (response.ok) {
        setStatus('sucesso');
        e.target.reset();
        setTimeout(() => setStatus(''), 5000);
      } else {
        setStatus('erro');
      }
    } catch (error) {
      setStatus('erro');
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto py-16 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-brand-gold mb-4">Fale Conosco</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Tem dúvidas, sugestões ou reclamações? Escolha a aba abaixo, preencha o formulário ou fale conosco diretamente pelas redes sociais.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* COLUNA ESQUERDA: INFORMAÇÕES E REDES */}
        <div className="bg-black/30 p-8 rounded-lg border border-white/10 h-fit">
          <h2 className="text-2xl font-bold text-white mb-6">Canais Diretos</h2>
          
          <div className="space-y-4">
            <a href="mailto:contato@veritastheologica.com" className="flex items-center gap-4 text-gray-300 hover:text-brand-gold transition-colors">
              <div className="bg-brand-gold/10 p-3 rounded-full text-brand-gold">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </div>
              <div>
                <p className="font-semibold text-white">E-mail</p>
                <p className="text-sm">contato@veritastheologica.com</p>
              </div>
            </a>

            <a href="https://wa.me/5517991266841" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-gray-300 hover:text-brand-gold transition-colors">
              <div className="bg-green-500/10 p-3 rounded-full text-green-500">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              </div>
              <div>
                <p className="font-semibold text-white">WhatsApp</p>
                <p className="text-sm">Clique para conversar</p>
              </div>
            </a>

            <a href="https://www.instagram.com/prof.mariogabriel" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-gray-300 hover:text-brand-gold transition-colors">
              <div className="bg-pink-500/10 p-3 rounded-full text-pink-500">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </div>
              <div>
                <p className="font-semibold text-white">Instagram</p>
                <p className="text-sm">@prof.mariogabriel</p>
              </div>
            </a>
          </div>
        </div>

        {/* COLUNA DIREITA: FORMULÁRIO COM ABAS */}
        <div className="bg-black/30 p-8 rounded-lg border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-6">Envie sua Mensagem</h2>
          
          {/* BOTÕES DAS ABAS */}
          <div className="flex flex-wrap gap-2 mb-6">
            <button 
              onClick={() => { setActiveTab('contato'); setStatus(''); }}
              className={`px-4 py-2 rounded text-sm font-bold transition-colors ${activeTab === 'contato' ? 'bg-brand-gold text-black' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}
            >
              Dúvidas / Contato
            </button>
            <button 
              onClick={() => { setActiveTab('sugestao'); setStatus(''); }}
              className={`px-4 py-2 rounded text-sm font-bold transition-colors ${activeTab === 'sugestao' ? 'bg-brand-gold text-black' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}
            >
              Sugestão
            </button>
            <button 
              onClick={() => { setActiveTab('reclamacao'); setStatus(''); }}
              className={`px-4 py-2 rounded text-sm font-bold transition-colors ${activeTab === 'reclamacao' ? 'bg-brand-gold text-black' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}
            >
              Reclamação
            </button>
            {/* NOVA ABA: CUPOM */}
            <button 
              onClick={() => { setActiveTab('cupom'); setStatus(''); }}
              className={`px-4 py-2 rounded text-sm font-bold transition-colors ${activeTab === 'cupom' ? 'bg-brand-gold text-black' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}
            >
              Cupons de Desconto
            </button>
          </div>

          {/* FORMULÁRIO CONDICIONAL */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {activeTab === 'cupom' ? (
              <>
                <div className="mb-4 text-sm text-gray-400">
                  <p className="mb-2"><strong className="text-white">Inscreva-se para ganhar desconto no Curso de Teologia presencial SEMINAD São José do Rio Preto</strong></p>
                  <p>E fique por dentro das novidades do Veritas Theologica respondendo ao formulário a seguir.</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-1">Seu Nome</label>
                  <input type="text" name="nome" required className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white focus:outline-none focus:border-brand-gold" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-1">Sua Idade</label>
                  <input type="number" name="idade" required className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white focus:outline-none focus:border-brand-gold" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-1">Sua Cidade</label>
                  <input type="text" name="cidade" required className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white focus:outline-none focus:border-brand-gold" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-1">Seu Telefone</label>
                  <input type="tel" name="telefone" required className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white focus:outline-none focus:border-brand-gold" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-1">Seu E-mail</label>
                  <input type="email" name="email" required className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white focus:outline-none focus:border-brand-gold" />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-1">Seu Nome</label>
                  <input type="text" name="nome" required className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white focus:outline-none focus:border-brand-gold" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-1">Seu E-mail</label>
                  <input type="email" name="email" required className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white focus:outline-none focus:border-brand-gold" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-1">Mensagem</label>
                  <textarea name="mensagem" required rows="4" className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white focus:outline-none focus:border-brand-gold"></textarea>
                </div>
              </>
            )}

            <button 
              type="submit" 
              disabled={status === 'enviando'}
              className="w-full bg-brand-gold text-black font-bold py-3 px-8 rounded hover:bg-yellow-500 transition-colors disabled:opacity-50"
            >
              {status === 'enviando' ? 'Enviando...' : 'Enviar Mensagem'}
            </button>

            {status === 'sucesso' && (
              <p className="text-green-500 text-center text-sm mt-2">Mensagem enviada com sucesso! Entraremos em contato em breve.</p>
            )}
            {status === 'erro' && (
              <p className="text-red-500 text-center text-sm mt-2">Ocorreu um erro ao enviar. Por favor, tente novamente ou use o WhatsApp.</p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}