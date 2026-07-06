import { cloneElement, useRef } from 'react';
import type { ReactElement } from 'react';
import { gsap } from 'gsap';
import { useAppStore } from '../../store/useAppStore';

interface MagneticProps {
  children: ReactElement;
  strength?: number;
}

// Wraps a single element so it drifts toward the pointer on hover, then springs back.
export function Magnetic({ children, strength = 0.4 }: MagneticProps) {
  const ref = useRef<HTMLElement>(null);
  const xTo = useRef<gsap.QuickToFunc>();
  const yTo = useRef<gsap.QuickToFunc>();
  const reducedMotion = useAppStore((s) => s.reducedMotion);

  const ensure = () => {
    if (!ref.current) return;
    if (!xTo.current) {
      xTo.current = gsap.quickTo(ref.current, 'x', { duration: 0.5, ease: 'elastic.out(1,0.4)' });
      yTo.current = gsap.quickTo(ref.current, 'y', { duration: 0.5, ease: 'elastic.out(1,0.4)' });
    }
  };

  const onMove = (e: React.PointerEvent) => {
    if (reducedMotion || !ref.current) return;
    ensure();
    const r = ref.current.getBoundingClientRect();
    const relX = e.clientX - (r.left + r.width / 2);
    const relY = e.clientY - (r.top + r.height / 2);
    xTo.current?.(relX * strength);
    yTo.current?.(relY * strength);
  };

  const onLeave = () => {
    xTo.current?.(0);
    yTo.current?.(0);
  };

  return cloneElement(children, {
    ref,
    onPointerMove: onMove,
    onPointerLeave: onLeave,
    'data-cursor-magnetic': '',
  });
}
