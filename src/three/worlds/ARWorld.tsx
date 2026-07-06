import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import { paletteUniforms } from '../shared/paletteUniforms';
import { frameState } from '../../store/frameState';
import { useAppStore } from '../../store/useAppStore';

// A VR headset — the clearest single icon for AR/VR & gaming. Floats and turns
// toward the pointer.
export function ARWorld() {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useAppStore((s) => s.reducedMotion);

  const mats = useMemo(
    () => ({
      visor: new THREE.MeshStandardMaterial({ roughness: 0.32, metalness: 0.2, toneMapped: false }),
      strap: new THREE.MeshStandardMaterial({ roughness: 0.6, toneMapped: false }),
      lens: new THREE.MeshStandardMaterial({
        color: '#0b0b0b',
        emissive: new THREE.Color('#000'),
        emissiveIntensity: 0.9,
        roughness: 0.15,
        metalness: 0.1,
        toneMapped: false,
      }),
    }),
    [],
  );

  useFrame((state) => {
    mats.visor.color.copy(paletteUniforms.uPop2.value);
    mats.strap.color.copy(paletteUniforms.uInk.value);
    mats.lens.emissive.copy(paletteUniforms.uPop0.value);
    const g = groupRef.current;
    if (g) {
      const t = reducedMotion ? 0 : state.clock.elapsedTime;
      g.rotation.y += (frameState.pointerX * 0.7 + Math.sin(t * 0.2) * 0.1 - g.rotation.y) * 0.05;
      g.rotation.x += (-frameState.pointerY * 0.35 - g.rotation.x) * 0.05;
    }
  });

  return (
    <group ref={groupRef} scale={1.15}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={1.5} />
      <pointLight position={[-3, -2, 3]} intensity={18} />

      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={reducedMotion ? 0 : 0.12}
        floatIntensity={reducedMotion ? 0 : 0.5}
      >
        {/* visor body */}
        <RoundedBox args={[2.15, 1.05, 0.95]} radius={0.3} smoothness={5} material={mats.visor} />

        {/* two lenses on the front face */}
        {[-0.5, 0.5].map((x) => (
          <mesh key={x} position={[x, 0.03, 0.49]} rotation={[Math.PI / 2, 0, 0]} material={mats.lens}>
            <cylinderGeometry args={[0.33, 0.35, 0.06, 36]} />
          </mesh>
        ))}

        {/* nose gap notch */}
        <mesh position={[0, -0.5, 0.42]}>
          <boxGeometry args={[0.42, 0.28, 0.3]} />
          <meshBasicMaterial color="#000" transparent opacity={0.35} toneMapped={false} />
        </mesh>

        {/* head strap wrapping around the back */}
        <mesh rotation={[0, Math.PI / 2, 0]} material={mats.strap}>
          <torusGeometry args={[1.18, 0.085, 14, 60, Math.PI * 1.15]} />
        </mesh>
      </Float>
    </group>
  );
}
