// pages/index.page.jsx
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import { AppRoutes } from '../src/AppRoutes';
import { ebooks } from '../src/data/ebooks';

export { Page };

function Page({ url, head }) {
  // O Vike vai injetar o HTML pré-renderizado aqui
  return <div dangerouslySetInnerHTML={{ __html: head.html }} />;
}

export async function onBeforeRender(pageContext) {
  const { url } = pageContext;
  const helmetContext = {};

  // Renderiza o App para uma string HTML
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </HelmetProvider>
  );

  const { helmet } = helmetContext;

  // Define os valores padrão (Home)
  let title = 'Veritas Theologica';
  let description = 'Explore as Escrituras Sagradas através de uma nova perspectiva.';
  let image = 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg';

  // Se for a página de um livro, pega os dados específicos
  if (url.startsWith('/livro/')) {
    const id = url.split('/').pop();
    const livro = ebooks.find(l => l.id === id);
    if (livro) {
      title = `${livro.titulo} - Veritas Theologica`;
      description = livro.subtitulo || livro.descricao;
      image = `https://mariocervo.github.io${livro.capa}`;
    }
  }

  // Retorna as metatags para o Vike injetar no <head>
  return {
    pageContext: {
      head: {
        html,
        title,
        elements: [
          { tag: 'meta', props: { property: 'og:title', content: title } },
          { tag: 'meta', props: { property: 'og:description', content: description } },
          { tag: 'meta', props: { property: 'og:image', content: image } },
          { tag: 'meta', props: { property: 'og:type', content: url === '/' ? 'website' : 'book' } },
          { tag: 'meta', props: { property: 'og:url', content: `https://mariocervo.github.io/veritas-theologica${url}` } },
          { tag: 'meta', props: { name: 'twitter:card', content: 'summary_large_image' } },
          { tag: 'meta', props: { name: 'twitter:title', content: title } },
          { tag: 'meta', props: { name: 'twitter:description', content: description } },
          { tag: 'meta', props: { name: 'twitter:image', content: image } },
        ],
      },
    },
  };
}