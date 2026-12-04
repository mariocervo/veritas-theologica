// ssr.config.js
export default {
  siteUrl: 'https://mariocervo.github.io/veritas-theologica',
  siteName: 'Veritas Theologica',
  appLayoutPath: '/src/AppLayout.jsx', // <-- ADICIONADO AQUI
  routes: [
    {
      path: '/',
      meta: {
        title: 'Veritas Theologica - Livros e E-books Teológicos',
        description: 'Explore as Escrituras Sagradas através de uma nova perspectiva.',
        image: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg',
        type: 'website'
      }
    },
    {
      path: '/sobre',
      meta: {
        title: 'Sobre Nós - Veritas Theologica',
        image: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg'
      }
    },
    {
      path: '/contato',
      meta: {
        title: 'Contato - Veritas Theologica',
        image: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg'
      }
    },
    {
      path: '/artigos',
      meta: {
        title: 'Artigos Teológicos - Veritas Theologica',
        image: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg'
      }
    },
    {
      path: '/cursos',
      meta: {
        title: 'Cursos de Teologia - Veritas Theologica',
        image: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg'
      }
    },
    {
      path: '/indicacoes',
      meta: {
        title: 'Indicações de Obras - Veritas Theologica',
        image: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg'
      }
    },
    {
      path: '/livro/do-covado-ao-talento',
      meta: {
        title: 'Do Côvado ao Talento - Veritas Theologica',
        description: 'Entenda as medidas bíblicas e descubra uma nova dimensão das Escrituras.',
        image: 'https://mariocervo.github.io/veritas-theologica/images/capa.jpg',
        type: 'book'
      }
    }
  ]
}