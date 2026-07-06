import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import { paletteUniforms } from '../shared/paletteUniforms';
import { frameState } from '../../store/frameState';
import { useAppStore } from '../../store/useAppStore';

// A browser window connected to a database — an unmistakable "full-stack" motif:
// the frontend on top, the data layer below, a live connection between them.
export function WebWorld() {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const reducedMotion = useAppStore((s) => s.reducedMotion);

  const mats = useMemo(
    () => ({
      screen: new THREE.MeshStandardMaterial({ color: '#f4f4f2', roughness: 0.5, toneMapped: false }),
      chrome: new THREE.MeshStandardMaterial({ roughness: 0.5, toneMapped: false }),
      db: new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.15, toneMapped: false }),
      wire: new THREE.MeshBasicMaterial({ toneMapped: false }),
      dot: [0, 1, 2].map(() => new THREE.MeshBasicMaterial({ toneMapped: false })),
      bar: [0, 1, 2, 3].map(() => new THREE.MeshStandardMaterial({ roughness: 0.6, toneMapped: false })),
    }),
    [],
  );

  useFrame((state) => {
    const p = paletteUniforms;
    const pops = [p.uPop0.value, p.uPop1.value, p.uPop2.value];
    mats.chrome.color.copy(p.uInk.value);
    mats.db.color.copy(p.uPop1.value);
    mats.wire.color.copy(p.uPop0.value);
    mats.dot.forEach((m, i) => m.color.copy(pops[i]));
    mats.bar.forEach((m, i) => m.color.copy(i % 2 === 0 ? pops[0] : p.uInk.value));

    const g = groupRef.current;
    if (g) {
      const t = reducedMotion ? 0 : state.clock.elapsedTime;
      g.rotation.y += (frameState.pointerX * 0.4 + Math.sin(t * 0.2) * 0.12 - g.rotation.y) * 0.05;
      g.rotation.x += (-frameState.pointerY * 0.22 - g.rotation.x) * 0.05;
    }
    // data packet travelling down the connection
    if (pulseRef.current && !reducedMotion) {
      const y = 0.15 - ((state.clock.elapsedTime * 0.9) % 1) * 1.1;
      pulseRef.current.position.y = y;
    }
  });

  return (
    <group ref={groupRef} scale={0.92} position={[0, 0.1, 0]}>
      <ambientLight intensity={0.85} />
      <directionalLight position={[2, 5, 4]} intensity={1.3} />

      <Float speed={reducedMotion ? 0 : 1.1} rotationIntensity={reducedMotion ? 0 : 0.1} floatIntensity={reducedMotion ? 0 : 0.4}>
        {/* ── Browser window (frontend) ── */}
        <group position={[0, 0.95, 0]}>
          <RoundedBox args={[2.5, 1.6, 0.14]} radius={0.07} smoothness={4} material={mats.screen} />
          {/* title bar */}
          <mesh position={[0, 0.62, 0.08]} material={mats.chrome}>
            <boxGeometry args={[2.5, 0.34, 0.02]} />
          </mesh>
          {/* traffic-light dots */}
          {[-1.08, -0.92, -0.76].map((x, i) => (
            <mesh key={x} position={[x, 0.62, 0.1]} material={mats.dot[i]}>
              <circleGeometry args={[0.055, 24]} />
            </mesh>
          ))}
          {/* content rows */}
          {[0.2, -0.05, -0.3, -0.55].map((y, i) => (
            <mesh key={y} position={[-0.35 + (i % 2) * 0.15, y, 0.09]} material={mats.bar[i]}>
              <boxGeometry args={[1.6 - (i % 2) * 0.5, 0.11, 0.01]} />
            </mesh>
          ))}
        </group>

        {/* ── Connection + travelling data packet ── */}
        <mesh position={[0, 0, 0]} material={mats.wire}>
          <boxGeometry args={[0.04, 1.1, 0.04]} />
        </mesh>
        <mesh ref={pulseRef} position={[0, 0.1, 0]} material={mats.wire}>
          <boxGeometry args={[0.14, 0.14, 0.14]} />
        </mesh>

        {/* ── Database (data layer) ── */}
        <group position={[0, -1.0, 0]}>
          {[0, 0.26, 0.52].map((y) => (
            <mesh key={y} position={[0, y - 0.26, 0]} material={mats.db}>
              <cylinderGeometry args={[0.55, 0.55, 0.2, 40]} />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  );
}
