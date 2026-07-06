import { Color, Vector2 } from 'three';
import type { Palette } from '../../data/palettes';

// Stable uniform singletons. We MUTATE `.value` in place on palette change so
// every material that references these recolors instantly — no shader recompile,
// no re-link, no GC churn. All R3F materials import these same objects.
export const paletteUniforms = {
  uBg: { value: new Color('#f4efe3') },
  uInk: { value: new Color('#141110') },
  uPop0: { value: new Color('#ff2b2b') },
  uPop1: { value: new Color('#1b4dff') },
  uPop2: { value: new Color('#ffcf00') },
  uHalftone: { value: new Color('#1b4dff') },
  uDuoDark: { value: new Color('#141110') },
  uDuoLight: { value: new Color('#ff2b2b') },
  // shared frame state pushed every rAF
  uProgress: { value: 0 }, // global scroll 0..1
  uPointer: { value: new Vector2(0, 0) }, // normalized -1..1
  uTime: { value: 0 },
};

export function applyPaletteToUniforms(p: Palette) {
  paletteUniforms.uBg.value.set(p.bg);
  paletteUniforms.uInk.value.set(p.ink);
  paletteUniforms.uPop0.value.set(p.pop[0]);
  paletteUniforms.uPop1.value.set(p.pop[1]);
  paletteUniforms.uPop2.value.set(p.pop[2]);
  paletteUniforms.uHalftone.value.set(p.halftone);
  paletteUniforms.uDuoDark.value.set(p.duotoneDark);
  paletteUniforms.uDuoLight.value.set(p.duotoneLight);
}

// Convenience for picking a pop color by accent index (0..2).
export function popUniform(accent: 0 | 1 | 2) {
  return [paletteUniforms.uPop0, paletteUniforms.uPop1, paletteUniforms.uPop2][accent];
}
