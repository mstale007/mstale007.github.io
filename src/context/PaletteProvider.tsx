import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { pickDifferentPalette, pickRandomPalette, type Palette } from '../data/palettes';
import { useAppStore } from '../store/useAppStore';

interface PaletteContextValue {
  palette: Palette;
  reroll: () => void;
}

const PaletteContext = createContext<PaletteContextValue | null>(null);

function writeCssVars(p: Palette) {
  const r = document.documentElement.style;
  r.setProperty('--c-bg', p.bg);
  r.setProperty('--c-ink', p.ink);
  r.setProperty('--c-pop-0', p.pop[0]);
  r.setProperty('--c-pop-1', p.pop[1]);
  r.setProperty('--c-pop-2', p.pop[2]);
  r.setProperty('--c-halftone', p.halftone);
  r.setProperty('--c-duo-dark', p.duotoneDark);
  r.setProperty('--c-duo-light', p.duotoneLight);
}

interface PaletteProviderProps {
  children: ReactNode;
  onPalette?: (p: Palette) => void;
}

export function PaletteProvider({ children, onPalette }: PaletteProviderProps) {
  // Random pick on first render → the signature "new colors every reload".
  const [palette, setPalette] = useState<Palette>(() => pickRandomPalette());
  const setPaletteName = useAppStore((s) => s.setPaletteName);

  // Synchronous before paint: DOM (CSS vars) + WebGL (uniforms) recolor together.
  useLayoutEffect(() => {
    writeCssVars(palette);
    onPalette?.(palette);
    setPaletteName(palette.name);
    document.documentElement.setAttribute('data-palette', palette.id);
  }, [palette, setPaletteName, onPalette]);

  const reroll = useCallback(() => {
    // Brief global color-transition window so the live swap feels intentional.
    const el = document.documentElement;
    el.classList.add('reroll-anim');
    setPalette((cur) => pickDifferentPalette(cur));
    window.setTimeout(() => el.classList.remove('reroll-anim'), 700);
  }, []);

  const value = useMemo(() => ({ palette, reroll }), [palette, reroll]);
  return <PaletteContext.Provider value={value}>{children}</PaletteContext.Provider>;
}

export function usePalette() {
  const ctx = useContext(PaletteContext);
  if (!ctx) throw new Error('usePalette must be used within PaletteProvider');
  return ctx;
}
