export default {
  siteUrl: 'https://mariocervo.github.io/veritas-theologica',
  siteName: 'Veritas Theologica',
  appLayoutPath: '/src/AppLayout.jsx',
  routes: [
    {
      path: '/',
      tags: [
        { tag: 'title', content: 'Veritas Theologica - Livros e E-books Teológicos' },
        { tag: 'meta', props: { name: 'description', content: 'Explore as Escrituras Sagradas através de uma nova perspectiva.' } },
        { tag: 'link', props: { rel: 'canonical', href: 'https://mariocervo.github.io/veritas-theologica/' } },
        { tag: 'meta', props: { property: 'og:title', content: 'Veritas Theologica - Livros e E-books Teológicos' } },
        { tag: 'meta', props: { property: 'og:description', content: 'Explore as Escrituras Sagradas através de uma nova perspectiva.' } },
        { tag: 'meta', props: { property: 'og:image', content: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg' } },
        { tag: 'meta', props: { property: 'og:type', content: 'website' } },
        { tag: 'meta', props: { property: 'og:url', content: 'https://mariocervo.github.io/veritas-theologica/' } },
        { tag: 'meta', props: { property: 'og:site_name', content: 'Veritas Theologica' } },
        { tag: 'meta', props: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', props: { name: 'twitter:title', content: 'Veritas Theologica - Livros e E-books Teológicos' } },
        { tag: 'meta', props: { name: 'twitter:description', content: 'Explore as Escrituras Sagradas através de uma nova perspectiva.' } },
        { tag: 'meta', props: { name: 'twitter:image', content: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg' } }
      ]
    },
    {
      path: '/livro/do-covado-ao-talento',
      tags: [
        { tag: 'title', content: 'Do Côvado ao Talento - Veritas Theologica' },
        { tag: 'meta', props: { name: 'description', content: 'Entenda as medidas bíblicas e descubra uma nova dimensão das Escrituras.' } },
        { tag: 'link', props: { rel: 'canonical', href: 'https://mariocervo.github.io/veritas-theologica/livro/do-covado-ao-talento' } },
        { tag: 'meta', props: { property: 'og:title', content: 'Do Côvado ao Talento - Veritas Theologica' } },
        { tag: 'meta', props: { property: 'og:description', content: 'Entenda as medidas bíblicas e descubra uma nova dimensão das Escrituras.' } },
        { tag: 'meta', props: { property: 'og:image', content: 'https://mariocervo.github.io/veritas-theologica/images/capa.jpg' } },
        { tag: 'meta', props: { property: 'og:type', content: 'book' } },
        { tag: 'meta', props: { property: 'og:url', content: 'https://mariocervo.github.io/veritas-theologica/livro/do-covado-ao-talento' } },
        { tag: 'meta', props: { property: 'og:site_name', content: 'Veritas Theologica' } },
        { tag: 'meta', props: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', props: { name: 'twitter:title', content: 'Do Côvado ao Talento - Veritas Theologica' } },
        { tag: 'meta', props: { name: 'twitter:description', content: 'Entenda as medidas bíblicas e descubra uma nova dimensão das Escrituras.' } },
        { tag: 'meta', props: { name: 'twitter:image', content: 'https://mariocervo.github.io/veritas-theologica/images/capa.jpg' } }
      ]
    }
  ]
}