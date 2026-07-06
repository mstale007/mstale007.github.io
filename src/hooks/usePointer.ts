import { useEffect } from 'react';
import { frameState } from '../store/frameState';
import { paletteUniforms } from '../three/shared/paletteUniforms';

// One global pointer listener → normalized frameState + uPointer uniform.
// Everything else (cursor, particle repulsion, world tilt) reads from there.
export function usePointer() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      frameState.pointerX = nx;
      frameState.pointerY = ny;
      frameState.pointerPx.x = e.clientX;
      frameState.pointerPx.y = e.clientY;
      frameState.hasPointer = true;
      paletteUniforms.uPointer.value.set(nx, ny);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
}
