import { create } from 'zustand';
import type { DomainId } from '../data/types';

export type QualityTier = 'high' | 'mid' | 'low';

interface AppState {
  ready: boolean;
  setReady: (v: boolean) => void;

  tier: QualityTier;
  setTier: (t: QualityTier) => void;

  reducedMotion: boolean;
  setReducedMotion: (v: boolean) => void;

  audioOn: boolean;
  toggleAudio: () => void;

  activeDomain: DomainId | null;
  setActiveDomain: (d: DomainId | null) => void;

  paletteName: string;
  setPaletteName: (n: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  ready: false,
  setReady: (v) => set({ ready: v }),

  tier: 'high',
  setTier: (t) => set({ tier: t }),

  reducedMotion: false,
  setReducedMotion: (v) => set({ reducedMotion: v }),

  audioOn: false,
  toggleAudio: () => set((s) => ({ audioOn: !s.audioOn })),

  activeDomain: null,
  setActiveDomain: (d) => set({ activeDomain: d }),

  paletteName: '',
  setPaletteName: (n) => set({ paletteName: n }),
}));
