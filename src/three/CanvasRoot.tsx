import type { MutableRefObject, RefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr, PerformanceMonitor, View } from '@react-three/drei';
import { useAppStore } from '../store/useAppStore';

// The single, persistent, full-viewport WebGL canvas. Every 3D motif renders
// into it via drei <View> tracking divs. Fixed behind the DOM; the content
// punches transparent holes (see [data-webgl='on'] CSS) so the 3D shows through.
export function CanvasRoot({ eventSource }: { eventSource: RefObject<HTMLElement | null> }) {
  const tier = useAppStore((s) => s.tier);
  const dpr: [number, number] = tier === 'high' ? [1, 2] : tier === 'mid' ? [1, 1.5] : [1, 1];

  return (
    <Canvas
      className="canvas-root"
      eventSource={eventSource as MutableRefObject<HTMLElement>}
      eventPrefix="client"
      dpr={dpr}
      gl={{ antialias: tier !== 'low', powerPreference: 'high-performance', alpha: true }}
      camera={{ position: [0, 0, 5], fov: 40 }}
      onCreated={() => document.body.setAttribute('data-webgl', 'on')}
      style={{ position: 'fixed', inset: 0, width: '100vw', height: '100svh', pointerEvents: 'none', zIndex: 1 }}
    >
      <PerformanceMonitor>
        <AdaptiveDpr pixelated />
      </PerformanceMonitor>
      <View.Port />
    </Canvas>
  );
}
