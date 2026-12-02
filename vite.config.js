import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import metaMapPlugin from 'vite-plugin-react-meta-map';

export default defineConfig({
  base: '/veritas-theologica/', 
  plugins: [
    react(),
    metaMapPlugin({
      pageMetaMapFilePath: './src/pageMetaMap.js',
      pageTemplateFilePath: './src/PageTemplate.jsx',
    }),
  ],
});