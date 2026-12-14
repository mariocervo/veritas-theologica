import React from 'react';

const PageTemplate = ({ title, description, ogImage, ogType }) => {
  return (
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="icon" type="image/svg+xml" href="/veritas-theologica/favicon.svg" />

        {/* Tags Open Graph */}
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:type" content={ogType} />

        {/* Google Tag Manager (GTM) */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5MRQZGZQ"></script>

        {/* Google Analytics 4 (GA4) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-7WV68SQH80"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-7WV68SQH80');
              gtag('config', 'GTM-5MRQZGZQ');
            `,
          }}
        />
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe 
            src="https://www.googletagmanager.com/ns.html?id=GTM-5MRQZGZQ"
            height="0" 
            width="0" 
            style={{ display: 'none', visibility: 'hidden' }}
          ></iframe>
        </noscript>

        <div id="root"></div>

        {/* Tawk.to Live Chat - posicionado à esquerda acima do botão Assista */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API = Tawk_API || {};
              Tawk_API.customStyle = {
                visibility: {
                  desktop: {
                    position: 'bl',
                    xOffset: 24,
                    yOffset: 100
                  },
                  mobile: {
                    position: 'bl',
                    xOffset: 20,
                    yOffset: 92
                  }
                }
              };
              var Tawk_LoadStart = new Date();
              (function(){
                var s1 = document.createElement("script"),
                    s0 = document.getElementsByTagName("script")[0];
                s1.async = true;
                s1.src = 'https://embed.tawk.to/6b200d90436bf943cb77367e/1k9qj9v81';
                s1.charset = 'UTF-8';
                s1.setAttribute('crossorigin', '*');
                s0.parentNode.insertBefore(s1, s0);
              })();
            `,
          }}
        />
      </body>
    </html>
  );
};

export default PageTemplate;