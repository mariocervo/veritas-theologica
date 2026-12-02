import { useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { useEffect } from 'react';
import * as THREE from 'three';

export function TextureQuality({ texturePath }) {
  const { gl } = useThree();
  const texture = useTexture(texturePath);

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

  return null;
}