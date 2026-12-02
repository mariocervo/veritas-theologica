import React from 'react';
import HTMLFlipBook from 'react-pageflip';

const Page = React.forwardRef((props, ref) => {
  return (
    <div className="bg-white" ref={ref} style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
      <img 
        src={props.src} 
        alt={`Página ${props.number}`} 
        style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        draggable="false" 
      />
    </div>
  );
});

export function BookPreview({ pages }) {
  if (!pages || pages.length === 0) return null;

  return (
    <div className="flex items-center justify-center w-full h-[60vh] md:h-[70vh]">
      <HTMLFlipBook 
        // Aqui forçamos tamanhos que se adaptam bem a telas menores
        width={300} 
        height={420} 
        size="stretch"
        minWidth={280}
        maxWidth={450}
        minHeight={392}
        maxHeight={642}
        maxShadowOpacity={0.5}
        showCover={true}
        drawShadow={true}
        mobileScrollSupport={true}
        usePortrait={true}
        className="shadow-2xl"
      >
        {pages.map((page, index) => (
          <Page key={index} src={page} number={index + 1} />
        ))}
      </HTMLFlipBook>
    </div>
  );
}