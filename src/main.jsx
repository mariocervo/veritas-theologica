import React from 'react'
import ReactDOM from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import App from './App'
import './index.css'
import { initMetaPixel } from './lib/metaPixel'

// Inicializa o Pixel apenas em produção (evita disparos falsos no localhost)
if (import.meta.env.PROD) {
  initMetaPixel()
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </React.StrictMode>,
)