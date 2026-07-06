import { useEffect } from 'react';
import { getGPUTier } from 'detect-gpu';
import { useAppStore, type QualityTier } from '../store/useAppStore';

// Classify device capability once → drives particle counts, DPR, PostFX gating.
export function useQualityTier() {
  const setTier = useAppStore((s) => s.setTier);

  useEffect(() => {
    let cancelled = false;

    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
    const cores = navigator.hardwareConcurrency ?? 4;

    getGPUTier()
      .then((gpu) => {
        if (cancelled) return;
        let tier: QualityTier = 'mid';
        if (gpu.tier >= 3 && !coarse && mem >= 4 && cores >= 4) tier = 'high';
        else if (gpu.tier <= 1 || mem <= 2 || cores <= 2) tier = 'low';
        // Mobile/coarse pointers never get the heaviest tier.
        if (coarse && tier === 'high') tier = 'mid';
        setTier(tier);
      })
      .catch(() => {
        if (!cancelled) setTier(coarse ? 'low' : 'mid');
      });

    return () => {
      cancelled = true;
    };
  }, [setTier]);
}
