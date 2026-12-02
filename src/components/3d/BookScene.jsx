import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Float, ContactShadows } from '@react-three/drei';
import { Suspense } from 'react';
import { Book } from './Book';

// Agora a Cena também recebe a URL da capa
export function BookScene({ coverUrl }) {
  return (
    <div className="w-full h-[500px] md:h-[600px] cursor-grab active:cursor-grabbing relative z-10">
      <Canvas shadows camera={{ position: [0, 0, 11], fov: 45 }}>
        <Suspense fallback={null}>
          <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
            <Book coverUrl={coverUrl} />
          </Float>
          <ContactShadows position={[0, -2.5, 0]} opacity={0.6} scale={10} blur={2.5} far={4} />
          <Environment preset="city" />
        </Suspense>
        <OrbitControls enableZoom={true} enablePan={false} minDistance={8} maxDistance={15} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1} castShadow />
      </Canvas>
    </div>
  );
}