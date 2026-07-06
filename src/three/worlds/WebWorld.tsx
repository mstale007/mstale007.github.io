import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import { paletteUniforms } from '../shared/paletteUniforms';
import { frameState } from '../../store/frameState';
import { useAppStore } from '../../store/useAppStore';

// A floating "component library" — rounded UI cards drifting in depth, each with
// a title bar. Mihir's 40+ component Angular library / full-stack product work.
function lcg(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const CARD_COUNT = 11;

export function WebWorld() {
  const groupRef = useRef<THREE.Group>(null);
  const bodyMats = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const barMats = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const reducedMotion = useAppStore((s) => s.reducedMotion);

  const cards = useMemo(() => {
    const rng = lcg(42);
    return Array.from({ length: CARD_COUNT }, (_, i) => {
      const w = 0.7 + rng() * 0.5;
      const h = 0.5 + rng() * 0.45;
      return {
        i,
        pos: [(rng() - 0.5) * 3.4, (rng() - 0.5) * 2.6, (rng() - 0.5) * 1.8] as [number, number, number],
        rot: (rng() - 0.5) * 0.5,
        w,
        h,
        accent: i % 3,
        floatSpeed: 0.8 + rng() * 1.2,
      };
    });
  }, []);

  useFrame((state) => {
    const pops = [paletteUniforms.uPop0.value, paletteUniforms.uPop1.value, paletteUniforms.uPop2.value];
    bodyMats.current.forEach((m, i) => {
      if (m) m.color.copy(pops[cards[i].accent]);
    });
    barMats.current.forEach((m, i) => {
      if (m) m.color.copy(paletteUniforms.uInk.value);
    });
    if (groupRef.current) {
      const g = groupRef.current;
      const t = reducedMotion ? 0 : state.clock.elapsedTime;
      g.rotation.y += (frameState.pointerX * 0.35 + Math.sin(t * 0.15) * 0.1 - g.rotation.y) * 0.04;
      g.rotation.x += (-frameState.pointerY * 0.2 - g.rotation.x) * 0.04;
    }
  });

  return (
    <group ref={groupRef} scale={0.95}>
      <ambientLight intensity={0.85} />
      <directionalLight position={[2, 5, 4]} intensity={1.2} />
      {cards.map((c) => (
        <Float
          key={c.i}
          speed={reducedMotion ? 0 : c.floatSpeed}
          rotationIntensity={reducedMotion ? 0 : 0.4}
          floatIntensity={reducedMotion ? 0 : 0.7}
          position={c.pos}
        >
          <group rotation={[0, 0, c.rot]}>
            <RoundedBox args={[c.w, c.h, 0.06]} radius={0.05} smoothness={3}>
              <meshStandardMaterial
                ref={(m) => {
                  bodyMats.current[c.i] = m as THREE.MeshStandardMaterial | null;
                }}
                roughness={0.5}
                metalness={0.05}
                toneMapped={false}
              />
            </RoundedBox>
            {/* title bar */}
            <mesh position={[0, c.h / 2 - 0.08, 0.035]}>
              <planeGeometry args={[c.w * 0.86, 0.09]} />
              <meshStandardMaterial
                ref={(m) => {
                  barMats.current[c.i] = m as THREE.MeshStandardMaterial | null;
                }}
                toneMapped={false}
              />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  );
}
