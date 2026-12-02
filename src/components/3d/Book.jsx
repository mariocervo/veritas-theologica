import { useTexture } from '@react-three/drei';
import { useThree, useFrame } from '@react-three/fiber';
import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';

// Agora o componente recebe "coverUrl" como propriedade
export function Book({ coverUrl }) {
  const bookRef = useRef();
  const [hovered, setHovered] = useState(false);
  const { gl } = useThree();

  // Usa a URL que foi passada
  const texture = useTexture(coverUrl || '/images/capa.jpg');

  useEffect(() => {
    if (texture && gl) {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.generateMipmaps = true;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.anisotropy = gl.capabilities.getMaxAnisotropy();
      texture.needsUpdate = true;
    }
  }, [texture, gl]);

  useFrame((state, delta) => {
    if (bookRef.current) {
      bookRef.current.rotation.y += delta * 0.3;
      const targetScale = hovered ? 1.035 : 0.9;
      bookRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  return (
    <group ref={bookRef} scale={0.9} onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }} onPointerOut={(e) => { e.stopPropagation(); setHovered(false); }}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[3, 4.2, 0.2]} />
        <meshStandardMaterial attach="material-0" color="#111" />
        <meshStandardMaterial attach="material-1" color="#e5e5e5" />
        <meshStandardMaterial attach="material-2" color="#e5e5e5" />
        <meshStandardMaterial attach="material-3" color="#e5e5e5" />
        <meshStandardMaterial attach="material-4" map={texture} emissive="#eab308" emissiveIntensity={hovered ? 0.25 : 0} />
        <meshStandardMaterial attach="material-5" color="#111" />
      </mesh>
    </group>
  );
}