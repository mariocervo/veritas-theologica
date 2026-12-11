import { useState } from 'react';

export function News() {
  const [status, setStatus] = useState(''); // 'enviando', 'sucesso', 'erro'
  const [formData, setFormData] = useState({ nome: '', email: '' });

  // ⚠️ NOVA URL DO GOOGLE APPS SCRIPT INSERIDA AQUI
  const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbykaSY7igFmITuhrfXA-kFQaR-NPZq5Gh69dhGgrgRZpcZkAU13S7RB_7kz7BWbBIZ1/exec';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('enviando');

    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          // ALTERAÇÃO AQUI: text/plain evita o bloqueio de segurança (CORS) do Google
          'Content-Type': 'text/plain',
        },
        body: JSON.stringify(formData),
      });

      // Se não houver erro de rede, consideramos sucesso
      setStatus('sucesso');
      setFormData({ nome: '', email: '' }); // Limpa o formulário
    } catch (error) {
      console.error('Erro ao enviar:', error);
      setStatus('erro');
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto py-16 px-4 text-white">
      {/* Cabeçalho */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-brand-gold mb-4">
          Novidades e Descontos
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Fique por dentro dos descontos e novidades do Veritas Theologica. Cadastre seu e-mail abaixo.
        </p>
        <div className="w-24 h-1 bg-brand-gold mx-auto mt-6"></div>
      </div>

      {/* Formulário Nativo */}
      <div className="bg-black/40 border border-white/10 p-8 rounded-lg shadow-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">Seu Nome</label>
            <input
              type="text"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              required
              className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white focus:outline-none focus:border-brand-gold"
              placeholder="Digite seu nome"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">Seu E-mail</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white focus:outline-none focus:border-brand-gold"
              placeholder="seu@email.com"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'enviando'}
            className="w-full bg-brand-gold text-black font-bold py-3 px-8 rounded hover:bg-yellow-500 transition-colors disabled:opacity-50"
          >
            {status === 'enviando' ? 'Cadastrando...' : 'Cadastrar E-mail'}
          </button>

          {status === 'sucesso' && (
            <p className="text-green-500 text-center text-sm mt-2">
              E-mail cadastrado com sucesso! Fique de olho na sua caixa de entrada.
            </p>
          )}
          {status === 'erro' && (
            <p className="text-red-500 text-center text-sm mt-2">
              Ocorreu um erro ao cadastrar. Por favor, tente novamente.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}