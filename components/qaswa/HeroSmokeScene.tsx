'use client';

import { Float, shaderMaterial } from '@react-three/drei';
import { Canvas, extend, type ThreeElement, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

const SmokeParticleMaterial = shaderMaterial(
  {
    uTime: 0,
    uColor: new THREE.Color('#c58542'),
  },
  `
    attribute float aScale;
    attribute float aRandom;
    uniform float uTime;
    varying float vAlpha;

    void main() {
      float speed = 0.03 + aRandom * 0.025;
      float progress = fract(uTime * speed + aRandom + position.y * 0.1);
      vec3 transformed = position;

      transformed.y = mix(-3.2, 4.8, progress);
      transformed.x += sin(progress * 7.0 + aRandom * 20.0) * (0.24 + aRandom * 0.22);
      transformed.z += cos(progress * 5.4 + aRandom * 18.0) * (0.18 + aRandom * 0.16);
      transformed.x *= 0.8 + progress * 0.22;

      vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
      gl_PointSize = (18.0 + aScale * 18.0) * (1.0 / max(0.7, -mvPosition.z));
      gl_Position = projectionMatrix * mvPosition;

      float fadeIn = smoothstep(0.02, 0.18, progress);
      float fadeOut = 1.0 - smoothstep(0.66, 1.0, progress);
      vAlpha = fadeIn * fadeOut;
    }
  `,
  `
    uniform vec3 uColor;
    varying float vAlpha;

    void main() {
      float dist = distance(gl_PointCoord, vec2(0.5));
      float strength = smoothstep(0.5, 0.0, dist);
      gl_FragColor = vec4(uColor, strength * vAlpha * 0.58);
    }
  `,
);

extend({ SmokeParticleMaterial });

declare module '@react-three/fiber' {
  interface ThreeElements {
    smokeParticleMaterial: ThreeElement<typeof SmokeParticleMaterial>;
  }
}

function SmokePoints() {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<(THREE.ShaderMaterial & { uTime: number }) | null>(null);

  const geometry = useMemo(() => {
    const count = 900;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const randoms = new Float32Array(count);

    for (let index = 0; index < count; index += 1) {
      const stride = index * 3;
      const radius = Math.random() * 1.6;
      const angle = Math.random() * Math.PI * 2;

      positions[stride] = Math.cos(angle) * radius * 0.65;
      positions[stride + 1] = Math.random() * 4.2;
      positions[stride + 2] = Math.sin(angle) * radius * 0.42;
      scales[index] = Math.random();
      randoms[index] = Math.random();
    }

    return { count, positions, scales, randoms };
  }, []);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uTime = state.clock.getElapsedTime();
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.18) * 0.08;
    }
  });

  return (
    <points ref={pointsRef} position={[0, -0.4, 0]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[geometry.positions, 3]}
        />
        <bufferAttribute
          attach="attributes-aScale"
          args={[geometry.scales, 1]}
        />
        <bufferAttribute
          attach="attributes-aRandom"
          args={[geometry.randoms, 1]}
        />
      </bufferGeometry>
      <smokeParticleMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function HeroSmokeScene() {
  return (
    <Canvas
      dpr={[1, 1.7]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      <color attach="background" args={['#080706']} />
      <fog attach="fog" args={['#080706', 4.8, 10]} />
      <ambientLight intensity={0.35} />
      <pointLight position={[0, -2.8, 3]} color="#f3d285" intensity={12} distance={10} />
      <SmokePoints />
      <Float speed={1.8} floatIntensity={0.4} rotationIntensity={0.06}>
        <mesh position={[0, -2.35, 0]}>
          <sphereGeometry args={[0.22, 24, 24]} />
          <meshBasicMaterial color="#f3d285" transparent opacity={0.18} />
        </mesh>
      </Float>
    </Canvas>
  );
}
