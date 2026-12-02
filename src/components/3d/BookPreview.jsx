import React from 'react';
import HTMLFlipBook from 'react-pageflip';

// O segredo da biblioteca é usar React.forwardRef nas páginas
const Page = React.forwardRef((props, ref) => {
  return (
    <div className="bg-white" ref={ref} style={{ width: '100%', height: '100%' }}>
      <img 
        src={props.src} 
        alt={`Página ${props.number}`} 
        className="w-full h-full object-cover" 
        draggable="false" 
      />
    </div>
  );
});

export function BookPreview({ pages }) {
  if (!pages || pages.length === 0) return null;

  return (
    <div className="flex items-center justify-center w-full h-[70vh]">
      <HTMLFlipBook 
        width={400} 
        height={550} 
        size="stretch"
        minWidth={315}
        maxWidth={450}
        minHeight={450}
        maxHeight={642}
        maxShadowOpacity={0.5}
        showCover={true} // Faz a capa abrir sozinha
        drawShadow={true} // Cria a sombra 3D na dobra
        mobileScrollSupport={true}
        usePortrait={true} // Ajuda na estabilidade
        className="shadow-2xl"
      >
        {pages.map((page, index) => (
          <Page key={index} src={page} number={index + 1} />
        ))}
      </HTMLFlipBook>
    </div>
  );
}