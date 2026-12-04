import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Importação correta da biblioteca
import vitePrerenderStatic from 'vite-plugin-prerender-static' 

export default defineConfig({
  base: '/veritas-theologica/',
  plugins: [
    react(),
    // Chamada correta da função
    vitePrerenderStatic({ 
      routes: [
        {
          path: '/',
          tags: {
            title: 'Veritas Theologica - Livros e E-books Teológicos',
            description: 'Explore as Escrituras Sagradas através de uma nova perspectiva.',
            image: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg',
            url: 'https://mariocervo.github.io/veritas-theologica/',
            type: 'website'
          }
        },
        { 
          path: '/sobre', 
          tags: { 
            title: 'Sobre Nós - Veritas Theologica', 
            image: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg' 
          } 
        },
        { 
          path: '/contato', 
          tags: { 
            title: 'Contato - Veritas Theologica', 
            image: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg' 
          } 
        },
        { 
          path: '/artigos', 
          tags: { 
            title: 'Artigos Teológicos - Veritas Theologica', 
            image: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg' 
          } 
        },
        { 
          path: '/cursos', 
          tags: { 
            title: 'Cursos de Teologia - Veritas Theologica', 
            image: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg' 
          } 
        },
        { 
          path: '/indicacoes', 
          tags: { 
            title: 'Indicações de Obras - Veritas Theologica', 
            image: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor.jpg' 
          } 
        },
        {
          path: '/livro/do-covado-ao-talento',
          tags: {
            title: 'Do Côvado ao Talento - Veritas Theologica',
            description: 'Entenda as medidas bíblicas e descubra uma nova dimensão das Escrituras.',
            image: 'https://mariocervo.github.io/veritas-theologica/images/capa.jpg',
            url: 'https://mariocervo.github.io/veritas-theologica/livro/do-covado-ao-talento',
            type: 'book'
          }
        }
      ]
    })
  ]
})