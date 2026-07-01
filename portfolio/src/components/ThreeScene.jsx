import { Canvas } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import { Suspense, useRef } from 'react';

const Blob = ({ position, color, speed, distort, scale }) => {
  return (
    <Float speed={speed} rotationIntensity={1} floatIntensity={2}>
      <Sphere args={[1, 100, 200]} scale={scale} position={position}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={distort}
          speed={speed}
          roughness={0}
          metalness={1}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </Sphere>
    </Float>
  );
};

const ThreeScene = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={1} />
          <directionalLight position={[10, 10, 5]} intensity={2} />
          <pointLight position={[-10, -10, -10]} color="#22c55e" intensity={1} />
          
          <Blob 
            position={[8, 5, -8]} 
            color="#22c55e" 
            speed={2} 
            distort={0.4} 
            scale={2} 
          />
          <Blob 
            position={[-8, -5, -5]} 
            color="#10b981" 
            speed={1.5} 
            distort={0.5} 
            scale={1.5} 
          />
          <Blob 
            position={[2, -8, -12]} 
            color="#059669" 
            speed={1} 
            distort={0.3} 
            scale={2.5} 
          />
        </Suspense>
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#03050b]/20 to-[#03050b] pointer-events-none" />
    </div>
  );
};

export default ThreeScene;