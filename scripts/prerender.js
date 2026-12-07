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
    description: 'Explore as Escrituras Sagradas através de uma nova perspectiva.',
    // NOVA IMAGEM DA HOME:
    image: 'https://mariocervo.github.io/veritas-theologica/images/foto-autor-livro.jpg',
    url: 'https://mariocervo.github.io/veritas-theologica/',
    type: 'website'
  },
  {
    path: '/livro/do-covado-ao-talento',
    title: 'Do Côvado ao Talento - Veritas Theologica',
    description: 'Entenda as medidas bíblicas e descubra uma nova dimensão das Escrituras.',
    // NOVA IMAGEM DO LIVRO:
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
    .replace(/<meta name="description" content=".*?">/, `<meta name="description" content="${route.description}">`)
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