import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { paletteUniforms } from '../shared/paletteUniforms';
import { frameState } from '../../store/frameState';
import { useAppStore } from '../../store/useAppStore';

// A live "GPU die" — an instanced grid of cells whose heights & colors ripple
// like a utilization/thermal heatmap. Nods to Mihir's kernel-mode profiling work.
const N = 16;
const COUNT = N * N;
const SPACING = 0.12;

export function SystemsWorld() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useAppStore((s) => s.reducedMotion);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const cA = useMemo(() => new THREE.Color(), []);
  const cB = useMemo(() => new THREE.Color(), []);
  const out = useMemo(() => new THREE.Color(), []);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    cA.copy(paletteUniforms.uPop1.value);
    cB.copy(paletteUniforms.uPop0.value);
    const off = (N - 1) * SPACING * 0.5;
    let i = 0;
    for (let x = 0; x < N; x++) {
      for (let z = 0; z < N; z++) {
        const wave =
          0.5 +
          0.5 * Math.sin(t * 1.8 + x * 0.55 + z * 0.5) * Math.cos(t * 0.9 + z * 0.6);
        const h = 0.06 + wave * 0.6;
        dummy.position.set(x * SPACING - off, h * 0.5, z * SPACING - off);
        dummy.scale.set(0.085, h, 0.085);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        out.copy(cA).lerp(cB, wave);
        mesh.setColorAt(i, out);
        i++;
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

    if (groupRef.current) {
      const g = groupRef.current;
      g.rotation.y += (frameState.pointerX * 0.4 + 0.6 - g.rotation.y) * 0.04;
      g.rotation.x += (-frameState.pointerY * 0.2 + 0.62 - g.rotation.x) * 0.04;
    }
  });

  return (
    <group ref={groupRef} scale={1.15}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[2, 4, 3]} intensity={1.1} />
      <instancedMesh ref={meshRef} args={[undefined, undefined, COUNT]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.35} metalness={0.1} toneMapped={false} />
      </instancedMesh>
      {/* base plate */}
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[N * SPACING + 0.1, N * SPACING + 0.1]} />
        <meshBasicMaterial color={'#000'} transparent opacity={0.06} />
      </mesh>
    </group>
  );
}
