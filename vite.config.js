import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import metaMapPlugin from 'vite-plugin-react-meta-map';

export default defineConfig({
  plugins: [
    react(),
    metaMapPlugin({
      // Aponta para o arquivo que contém a lista de páginas e metadados
      pageMetaMapFilePath: './src/pageMetaMap.js',
      // Aponta para o componente que serve de "molde" para o HTML
      pageTemplateFilePath: './src/PageTemplate.jsx',
    }),
  ],
});