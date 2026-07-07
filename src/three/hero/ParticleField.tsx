import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { paletteUniforms } from '../shared/paletteUniforms';
import { frameState } from '../../store/frameState';
import { useAppStore } from '../../store/useAppStore';
import { sampleDraw } from './sampling';
import { drawAR, drawML, drawName, drawSystems, drawWeb } from './glyphs';

const COUNT = { high: 44000, mid: 22000, low: 9000 } as const;

const vertex = /* glsl */ `
  uniform float uW0, uW1, uW2, uW3, uW4;
  uniform float uTime, uSize, uPixelRatio, uReduced;
  uniform mediump float uSoft;
  uniform vec2 uPointer;
  uniform vec3 uPop0, uPop1, uPop2, uInk;
  attribute vec3 aP0, aP1, aP2, aP3, aP4;
  attribute float aRand;
  varying vec3 vColor;

  void main() {
    vec3 pos = aP0 * uW0 + aP1 * uW1 + aP2 * uW2 + aP3 * uW3 + aP4 * uW4;

    // organic drift
    float t = uTime * 0.6 + aRand * 6.2831;
    pos.xy += vec2(sin(t), cos(t * 1.13)) * 0.018 * (1.0 - uReduced);
    pos.z += sin(uTime * 0.5 + aRand * 12.0) * 0.06 * (1.0 - uReduced);

    // pointer repulsion in the field plane
    vec2 pw = uPointer * vec2(2.4, 1.35);
    vec2 d = pos.xy - pw;
    float dist = length(d);
    float force = smoothstep(0.85, 0.0, dist) * 0.55 * (1.0 - uReduced);
    pos.xy += normalize(d + 0.0001) * force;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(uSize * uPixelRatio / -mv.z, 1.0, mix(9.0, 16.0, uSoft) * uPixelRatio);

    // palette-driven color buckets
    vec3 c = uPop0;
    if (aRand > 0.78) c = uInk;
    else if (aRand > 0.52) c = uPop2;
    else if (aRand > 0.26) c = uPop1;
    vColor = c;
  }
`;

const fragment = /* glsl */ `
  precision mediump float;
  uniform float uOpacity;
  uniform mediump float uSoft;
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    // uSoft (mobile) widens the falloff + lowers peak alpha → a hazy, out-of-focus
    // wash so the copy stays readable on top.
    float inner = mix(0.34, 0.02, uSoft);
    float peak = mix(1.0, 0.5, uSoft);
    float a = smoothstep(0.5, inner, d) * peak;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a * uOpacity);
  }
`;

export function ParticleField() {
  const tier = useAppStore((s) => s.tier);
  const reducedMotion = useAppStore((s) => s.reducedMotion);
  const { gl } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const weights = useRef<Float32Array>(new Float32Array([1, 0, 0, 0, 0]));
  const mountRef = useRef(0);

  const count = COUNT[tier];
  // On phones the field sits right behind the summary copy → render it as a soft,
  // out-of-focus haze so the text stays readable.
  const mobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches;

  const { geometry, material } = useMemo(() => {
    const NAME_W = 820;
    const NAME_H = 380;
    const G = 360;
    const nameArr = sampleDraw(drawName, count, NAME_W, NAME_H, 11);
    const web = sampleDraw(drawWeb, count, G, G, 12);
    const ml = sampleDraw(drawML, count, G, G, 13);
    const ar = sampleDraw(drawAR, count, G, G, 14);
    const sys = sampleDraw(drawSystems, count, G, G, 15);

    const rand = new Float32Array(count);
    for (let i = 0; i < count; i++) rand[i] = (Math.sin(i * 12.9898) * 43758.5453) % 1;

    // scale glyphs up to match the name's footprint + give each target depth
    const scaleGlyph = (a: Float32Array, s: number, depth: number) => {
      for (let i = 0; i < count; i++) {
        a[i * 3] *= s;
        a[i * 3 + 1] *= s;
        a[i * 3 + 2] = (Math.abs(rand[i]) - 0.5) * depth;
      }
      return a;
    };
    scaleGlyph(nameArr, 1.0, 0.12);
    scaleGlyph(web, 1.5, 0.35);
    scaleGlyph(ml, 1.55, 0.35);
    scaleGlyph(ar, 1.6, 0.4);
    scaleGlyph(sys, 1.5, 0.3);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(nameArr.slice(), 3));
    geo.setAttribute('aP0', new THREE.BufferAttribute(nameArr, 3));
    geo.setAttribute('aP1', new THREE.BufferAttribute(web, 3));
    geo.setAttribute('aP2', new THREE.BufferAttribute(ml, 3));
    geo.setAttribute('aP3', new THREE.BufferAttribute(ar, 3));
    geo.setAttribute('aP4', new THREE.BufferAttribute(sys, 3));
    geo.setAttribute('aRand', new THREE.BufferAttribute(rand.map((r) => Math.abs(r)), 1));

    const mat = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uPop0: paletteUniforms.uPop0,
        uPop1: paletteUniforms.uPop1,
        uPop2: paletteUniforms.uPop2,
        uInk: paletteUniforms.uInk,
        uPointer: paletteUniforms.uPointer,
        uTime: { value: 0 },
        uW0: { value: 1 },
        uW1: { value: 0 },
        uW2: { value: 0 },
        uW3: { value: 0 },
        uW4: { value: 0 },
        uSize: { value: mobile ? 40 : 26 },
        uOpacity: { value: 0 },
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
        uReduced: { value: reducedMotion ? 1 : 0 },
        uSoft: { value: mobile ? 1 : 0 },
      },
    });
    return { geometry: geo, material: mat };
  }, [count, gl, reducedMotion, mobile]);

  useFrame((state, delta) => {
    const u = material.uniforms;
    const dt = Math.min(delta, 0.05);
    u.uTime.value = state.clock.elapsedTime;
    u.uReduced.value = reducedMotion ? 1 : 0;

    // fade in on mount; drei culls the View when the hero scrolls out of frame,
    // so no scroll-based fade is needed now that the hero sits below the masthead.
    mountRef.current = Math.min(1, mountRef.current + dt * 0.9);
    u.uOpacity.value = mountRef.current * (mobile ? 0.5 : 0.9);

    // cycle morph targets (name → web → ml → ar → systems → …)
    const desired = reducedMotion ? 0 : Math.floor(state.clock.elapsedTime / 3.1) % 5;
    const w = weights.current;
    const k = Math.min(1, dt * 2.6);
    for (let i = 0; i < 5; i++) w[i] += ((i === desired ? 1 : 0) - w[i]) * k;
    u.uW0.value = w[0];
    u.uW1.value = w[1];
    u.uW2.value = w[2];
    u.uW3.value = w[3];
    u.uW4.value = w[4];

    // subtle parallax toward the pointer
    if (groupRef.current) {
      const g = groupRef.current;
      const tx = frameState.pointerX * 0.16;
      const ty = -frameState.pointerY * 0.1;
      g.rotation.y += (tx - g.rotation.y) * 0.05;
      g.rotation.x += (ty - g.rotation.x) * 0.05;
    }
  });

  return (
    <group ref={groupRef} scale={0.92} position={[0, 0.05, 0]}>
      <points geometry={geometry} material={material} frustumCulled={false} />
    </group>
  );
}
