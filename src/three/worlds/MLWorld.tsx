import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { paletteUniforms } from '../shared/paletteUniforms';
import { frameState } from '../../store/frameState';
import { useAppStore } from '../../store/useAppStore';

// A rotating neural network: layered nodes with pulsing signals along the edges.
// Speaks to Mihir's ML work (adoption models, LLM agents, StyleGAN).
const LAYERS = [4, 6, 6, 3];

export function MLWorld() {
  const groupRef = useRef<THREE.Group>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const reducedMotion = useAppStore((s) => s.reducedMotion);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const { positions, edges, nodeCount } = useMemo(() => {
    const pos: THREE.Vector3[] = [];
    const layerIdx: number[] = [];
    const spanX = 2.6;
    LAYERS.forEach((n, li) => {
      const x = (li / (LAYERS.length - 1) - 0.5) * spanX;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + li * 0.4;
        const r = 0.9;
        pos.push(new THREE.Vector3(x, Math.cos(a) * r, Math.sin(a) * r));
        layerIdx.push(li);
      }
    });
    // edges between consecutive layers
    const e: number[] = [];
    let start = 0;
    for (let li = 0; li < LAYERS.length - 1; li++) {
      const aStart = start;
      const aCount = LAYERS[li];
      const bStart = start + aCount;
      const bCount = LAYERS[li + 1];
      for (let a = 0; a < aCount; a++) {
        for (let b = 0; b < bCount; b++) {
          e.push(aStart + a, bStart + b);
        }
      }
      start += aCount;
    }
    return { positions: pos, edges: e, nodeCount: pos.length };
  }, []);

  const lineGeom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const arr = new Float32Array(edges.length * 3);
    for (let i = 0; i < edges.length; i++) {
      const p = positions[edges[i]];
      arr[i * 3] = p.x;
      arr[i * 3 + 1] = p.y;
      arr[i * 3 + 2] = p.z;
    }
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return g;
  }, [edges, positions]);

  useFrame((state) => {
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const nodes = nodesRef.current;
    if (nodes) {
      for (let i = 0; i < nodeCount; i++) {
        const p = positions[i];
        const pulse = 1 + Math.sin(t * 2.4 + i * 0.9) * 0.28;
        dummy.position.copy(p);
        dummy.scale.setScalar(0.11 * pulse);
        dummy.updateMatrix();
        nodes.setMatrixAt(i, dummy.matrix);
      }
      nodes.instanceMatrix.needsUpdate = true;
      (nodes.material as THREE.MeshStandardMaterial).color.copy(paletteUniforms.uPop0.value);
      (nodes.material as THREE.MeshStandardMaterial).emissive.copy(paletteUniforms.uPop0.value);
    }
    if (linesRef.current) {
      const m = linesRef.current.material as THREE.LineBasicMaterial;
      m.color.copy(paletteUniforms.uInk.value);
      m.opacity = 0.18 + (reducedMotion ? 0 : Math.sin(t * 1.5) * 0.06 + 0.06);
    }
    if (groupRef.current) {
      const g = groupRef.current;
      g.rotation.y += (frameState.pointerX * 0.5 + t * 0.06 - g.rotation.y) * 0.05;
      g.rotation.x += (-frameState.pointerY * 0.25 - g.rotation.x) * 0.05;
    }
  });

  return (
    <group ref={groupRef} scale={0.92}>
      <ambientLight intensity={0.8} />
      <pointLight position={[3, 2, 4]} intensity={30} />
      <lineSegments ref={linesRef} geometry={lineGeom}>
        <lineBasicMaterial transparent opacity={0.2} toneMapped={false} />
      </lineSegments>
      <instancedMesh ref={nodesRef} args={[undefined, undefined, nodeCount]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial emissiveIntensity={0.6} roughness={0.4} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}
