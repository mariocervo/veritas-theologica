// scripts/prerender.js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, '..', 'dist');
const baseIndexPath = path.join(distDir, 'index.html');

// Lê o HTML base gerado pelo Vite
let baseHtml = fs.readFileSync(baseIndexPath, 'utf-8');

// Define as rotas e suas metatags
const routes = [
  {
    path: '/',
    title: 'Veritas Theologica - Livros e E-books Teológicos',
    description: 'Explore as Escrituras Sagradas através de uma nova perspectiva. Livros digitais e físicos de teologia.',
    image: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor-livro.jpg',
    url: 'https://mariocervo.github.io/veritas-theologica/',
    type: 'website'
  },
  {
    path: '/sobre',
    title: 'Sobre Nós - Veritas Theologica',
    description: 'Conheça a história, a missão e o autor por trás da Veritas Theologica.',
    image: 'https://mariocervo.github.io/veritas-theologica/images/autor.jpg',
    url: 'https://mariocervo.github.io/veritas-theologica/sobre',
    type: 'website'
  },
  {
    path: '/cursos',
    title: 'Cursos de Teologia - Veritas Theologica',
    description: 'Aprofunde seus conhecimentos com nossos cursos exclusivos.',
    image: 'https://mariocervo.github.io/veritas-theologica/images/curso-capa.jpg',
    url: 'https://mariocervo.github.io/veritas-theologica/cursos',
    type: 'website'
  },
  {
    path: '/artigos',
    title: 'Artigos Teológicos - Veritas Theologica',
    description: 'Reflexões acadêmicas, bíblicas e apologéticas para o seu crescimento espiritual e intelectual.',
    image: 'https://mariocervo.github.io/veritas-theologica/images/artigo-capa.jpg',
    url: 'https://mariocervo.github.io/veritas-theologica/artigos',
    type: 'website'
  },
  {
    path: '/artigos/a-importancia-da-hermeneutica',
    title: 'A Importância da Hermenêutica Bíblica - Veritas Theologica',
    description: 'Como interpretar as Escrituras corretamente sem cair em alegorias excessivas ou literalismo extremo.',
    image: 'https://mariocervo.github.io/veritas-theologica/images/artigo-capa.jpg',
    url: 'https://mariocervo.github.io/veritas-theologica/artigos/a-importancia-da-hermeneutica',
    type: 'article'
  },
  {
    path: '/indicacoes',
    title: 'Indicações de Obras - Veritas Theologica',
    description: 'Recomendações de livros essenciais para o estudante de teologia.',
    image: 'https://mariocervo.github.io/veritas-theologica/images/indicacao-capa.jpg',
    url: 'https://mariocervo.github.io/veritas-theologica/indicacoes',
    type: 'website'
  },
  {
    path: '/contato',
    title: 'Contato - Veritas Theologica',
    description: 'Fale conosco, envie sugestões ou tire dúvidas sobre nossos livros e cursos.',
    image: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor-livro.jpg',
    url: 'https://mariocervo.github.io/veritas-theologica/contato',
    type: 'website'
  },
  {
    path: '/novidades',
    title: 'Novidades e Descontos - Veritas Theologica',
    description: 'Cadastre seu e-mail para receber novidades e descontos exclusivos.',
    image: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor-livro.jpg',
    url: 'https://mariocervo.github.io/veritas-theologica/novidades',
    type: 'website'
  },
  {
    path: '/livro/do-covado-ao-talento',
    title: 'Do Côvado ao Talento - Veritas Theologica',
    description: 'Entenda as medidas bíblicas e descubra uma nova dimensão das Escrituras.',
    image: 'https://mariocervo.github.io/veritas-theologica/images/capa-livro.jpg',
    url: 'https://mariocervo.github.io/veritas-theologica/livro/do-covado-ao-talento',
    type: 'book'
  }
];

// Função para criar as pastas e os arquivos HTML
routes.forEach(route => {
  // Substitui as tags no HTML base
  let html = baseHtml
    .replace(/<title>.*?<\/title>/, `<title>${route.title}</title>`)
    .replace(/<meta name="description" content=".*?"\s*\/?>/, `<meta name="description" content="${route.description}">`)
    // Remove tags antigas de OG e Twitter, se existirem
    .replace(/<meta property="og:.*?>/g, '')
    .replace(/<meta name="twitter:.*?>/g, '');

  // Adiciona as novas tags antes do fechamento do </head>
  const tagsToInject = `
    <meta property="og:title" content="${route.title}">
    <meta property="og:description" content="${route.description}">
    <meta property="og:image" content="${route.image}">
    <meta property="og:url" content="${route.url}">
    <meta property="og:type" content="${route.type}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${route.title}">
    <meta name="twitter:description" content="${route.description}">
    <meta name="twitter:image" content="${route.image}">
  `;
  html = html.replace('</head>', `${tagsToInject}</head>`);

  // Define o caminho de saída
  const routePath = route.path === '/' ? '' : route.path;
  const outputDir = path.join(distDir, routePath);
  const outputPath = path.join(outputDir, 'index.html');

  // Cria a pasta se não existir
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Salva o arquivo
  fs.writeFileSync(outputPath, html);
  console.log(`✅ Página gerada: ${outputPath}`);
});

console.log('✅ Pré-renderização concluída com sucesso!');