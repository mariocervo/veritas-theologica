// ssr.config.js
export default {
  siteUrl: 'https://mariocervo.github.io/veritas-theologica',
  siteName: 'Veritas Theologica',
  appLayoutPath: '/src/AppLayout.jsx',
  routes: [
    {
      path: '/',
      tags: [
        { tag: 'meta', props: { property: 'og:title', content: 'Veritas Theologica - Livros e E-books Teológicos' } },
        { tag: 'meta', props: { property: 'og:description', content: 'Explore as Escrituras Sagradas através de uma nova perspectiva.' } },
        { tag: 'meta', props: { property: 'og:image', content: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg' } },
        { tag: 'meta', props: { property: 'og:type', content: 'website' } },
        { tag: 'meta', props: { property: 'og:url', content: 'https://mariocervo.github.io/veritas-theologica/' } },
        { tag: 'meta', props: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', props: { name: 'twitter:image', content: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg' } }
      ]
    },
    {
      path: '/sobre',
      tags: [
        { tag: 'meta', props: { property: 'og:title', content: 'Sobre Nós - Veritas Theologica' } },
        { tag: 'meta', props: { property: 'og:image', content: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg' } }
      ]
    },
    {
      path: '/contato',
      tags: [
        { tag: 'meta', props: { property: 'og:title', content: 'Contato - Veritas Theologica' } },
        { tag: 'meta', props: { property: 'og:image', content: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg' } }
      ]
    },
    {
      path: '/artigos',
      tags: [
        { tag: 'meta', props: { property: 'og:title', content: 'Artigos Teológicos - Veritas Theologica' } },
        { tag: 'meta', props: { property: 'og:image', content: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg' } }
      ]
    },
    {
      path: '/cursos',
      tags: [
        { tag: 'meta', props: { property: 'og:title', content: 'Cursos de Teologia - Veritas Theologica' } },
        { tag: 'meta', props: { property: 'og:image', content: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg' } }
      ]
    },
    {
      path: '/indicacoes',
      tags: [
        { tag: 'meta', props: { property: 'og:title', content: 'Indicações de Obras - Veritas Theologica' } },
        { tag: 'meta', props: { property: 'og:image', content: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg' } }
      ]
    },
    {
      path: '/livro/do-covado-ao-talento',
      tags: [
        { tag: 'meta', props: { property: 'og:title', content: 'Do Côvado ao Talento - Veritas Theologica' } },
        { tag: 'meta', props: { property: 'og:description', content: 'Entenda as medidas bíblicas e descubra uma nova dimensão das Escrituras.' } },
        { tag: 'meta', props: { property: 'og:image', content: 'https://mariocervo.github.io/veritas-theologica/images/capa.jpg' } },
        { tag: 'meta', props: { property: 'og:type', content: 'book' } },
        { tag: 'meta', props: { property: 'og:url', content: 'https://mariocervo.github.io/veritas-theologica/livro/do-covado-ao-talento' } }
      ]
    }
  ]
}