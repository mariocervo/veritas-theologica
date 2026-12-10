import { useTexture } from '@react-three/drei';
import { useThree, useFrame } from '@react-three/fiber';
import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';

export function Book({ coverUrl }) {
  const bookRef = useRef();
  const [hovered, setHovered] = useState(false);
  const { gl } = useThree();

  // 1. Carrega a capa que vem do seu ebooks.js (ex: /veritas-theologica/images/capa.jpg)
  const textureFront = useTexture(coverUrl || '/veritas-theologica/images/capa.jpg');
  
  // 2. Carrega a contracapa com o caminho absoluto correto do seu projeto
  const textureBack = useTexture('/veritas-theologica/images/contracapa.jpg');

  useEffect(() => {
    if (gl) {
      // Aplica a qualidade nas duas imagens
      [textureFront, textureBack].forEach((tex) => {
        if (tex) {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.generateMipmaps = true;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.anisotropy = gl.capabilities.getMaxAnisotropy();
          tex.needsUpdate = true;
        }
      });
    }
  }, [textureFront, textureBack, gl]);

  useFrame((state, delta) => {
    if (bookRef.current) {
      bookRef.current.rotation.y += delta * 0.3;
      const targetScale = hovered ? 1.035 : 0.9;
      bookRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  return (
    <group 
      ref={bookRef} 
      scale={0.9} 
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }} 
      onPointerOut={(e) => { e.stopPropagation(); setHovered(false); }}
    >
      <mesh castShadow receiveShadow>
        <boxGeometry args={[3, 4.2, 0.2]} />
        
        <meshStandardMaterial attach="material-0" color="#111" />
        <meshStandardMaterial attach="material-1" color="#e5e5e5" />
        <meshStandardMaterial attach="material-2" color="#e5e5e5" />
        <meshStandardMaterial attach="material-3" color="#e5e5e5" />
        
        {/* Frente (Capa) */}
        <meshStandardMaterial 
          attach="material-4" 
          map={textureFront} 
          emissive="#eab308" 
          emissiveIntensity={hovered ? 0.25 : 0} 
        />
        
        {/* Trás (Contracapa) */}
        <meshStandardMaterial 
          attach="material-5" 
          map={textureBack} 
        />
      </mesh>
    </group>
  );
}