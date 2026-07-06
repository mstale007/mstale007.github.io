import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';
import { paletteUniforms } from '../shared/paletteUniforms';
import { frameState } from '../../store/frameState';
import { useAppStore } from '../../store/useAppStore';

// A real-time morphing blob wrapped in a wireframe shell + an orbiting AR marker
// ring. Reacts to the pointer — the "real-time worlds" of Mihir's Snap/OnePlus AR.
export function ARWorld() {
  const groupRef = useRef<THREE.Group>(null);
  // MeshDistortMaterial instance (drei) — typed loosely for .color / .distort access.
  const distortRef = useRef<{ color: THREE.Color; distort: number } | null>(null);
  const wireRef = useRef<THREE.LineBasicMaterial>(null);
  const ringRef = useRef<THREE.Group>(null);
  const reducedMotion = useAppStore((s) => s.reducedMotion);

  useFrame((state) => {
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    if (distortRef.current) {
      distortRef.current.color.copy(paletteUniforms.uPop2.value);
      distortRef.current.distort = reducedMotion ? 0.2 : 0.34 + Math.sin(t * 0.8) * 0.08;
    }
    if (wireRef.current) wireRef.current.color.copy(paletteUniforms.uInk.value);
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.6;
      ringRef.current.rotation.x = Math.PI / 2.4;
    }
    if (groupRef.current) {
      const g = groupRef.current;
      g.rotation.y += (frameState.pointerX * 0.8 + t * 0.1 - g.rotation.y) * 0.05;
      g.rotation.x += (-frameState.pointerY * 0.5 - g.rotation.x) * 0.05;
    }
  });

  return (
    <group ref={groupRef} scale={1.12}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <pointLight position={[-3, -2, 2]} intensity={20} />

      {/* morphing core */}
      <mesh>
        <icosahedronGeometry args={[1, 12]} />
        <MeshDistortMaterial
          ref={distortRef as never}
          speed={reducedMotion ? 0 : 2}
          distort={0.34}
          roughness={0.25}
          metalness={0.15}
          toneMapped={false}
        />
      </mesh>

      {/* wireframe shell */}
      <lineSegments scale={1.28}>
        <edgesGeometry args={[new THREE.IcosahedronGeometry(1, 2)]} />
        <lineBasicMaterial ref={wireRef} transparent opacity={0.5} toneMapped={false} />
      </lineSegments>

      {/* orbiting marker ring */}
      <group ref={ringRef}>
        <mesh>
          <torusGeometry args={[1.7, 0.02, 8, 80]} />
          <meshBasicMaterial color={'#111'} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}
