'use client';

import { Sparkles } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

function EmberSculpture() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) {
      return;
    }

    groupRef.current.rotation.y += delta * 0.3;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.45) * 0.2;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.75) * 0.12;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <torusKnotGeometry args={[1.18, 0.34, 220, 32]} />
        <meshStandardMaterial
          color="#cba85a"
          emissive="#c58542"
          emissiveIntensity={0.8}
          metalness={0.55}
          roughness={0.3}
        />
      </mesh>
      <mesh scale={0.65}>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshStandardMaterial
          color="#f3d285"
          emissive="#cba85a"
          emissiveIntensity={1.25}
          transparent
          opacity={0.4}
          metalness={0.35}
          roughness={0.12}
        />
      </mesh>
      <Sparkles
        count={85}
        speed={0.28}
        size={2.4}
        scale={[4.6, 4.6, 4.6]}
        noise={1}
        color="#f3d285"
      />
    </group>
  );
}

export function StoryEmberScene() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 5.4], fov: 46 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.45} />
      <pointLight position={[3, 3, 4]} color="#f3d285" intensity={26} distance={12} />
      <pointLight position={[-2, -2, -2]} color="#c58542" intensity={10} distance={10} />
      <EmberSculpture />
    </Canvas>
  );
}

