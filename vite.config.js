import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import metaMapPlugin from 'vite-plugin-react-meta-map';

export default defineConfig({
  // A linha abaixo é a correção para o GitHub Pages.
  // Ela diz ao Vite que os arquivos estão na subpasta do projeto.
  base: '/veritas-theologica/', 
  plugins: [
    react(),
    metaMapPlugin({
      pageMetaMapFilePath: './src/pageMetaMap.js',
      pageTemplateFilePath: './src/PageTemplate.jsx',
    }),
  ],
});