import { useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';

// Syncs the OS "reduce motion" preference into the store (and reacts to changes).
export function useReducedMotion() {
  const setReducedMotion = useAppStore((s) => s.setReducedMotion);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReducedMotion(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [setReducedMotion]);
}
