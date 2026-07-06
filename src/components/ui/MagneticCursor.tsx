import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

type Variant = 'default' | 'link' | 'view';

// Difference-blend custom cursor: a fast dot + a lagging ring that grows over
// interactive targets. Disabled on coarse pointers via CSS.
export function MagneticCursor() {
  const root = useRef<HTMLDivElement>(null);
  const ringX = useRef<gsap.QuickToFunc>();
  const ringY = useRef<gsap.QuickToFunc>();
  const dotX = useRef<gsap.QuickToFunc>();
  const dotY = useRef<gsap.QuickToFunc>();
  const [variant, setVariant] = useState<Variant>('default');
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const ring = root.current?.querySelector<HTMLElement>('.cursor__ring');
    const dot = root.current?.querySelector<HTMLElement>('.cursor__dot');
    const lbl = root.current?.querySelector<HTMLElement>('.cursor__label');
    if (!ring || !dot || !lbl) return;

    document.body.setAttribute('data-cursor', 'on');
    ringX.current = gsap.quickTo(ring, 'x', { duration: 0.55, ease: 'power3.out' });
    ringY.current = gsap.quickTo(ring, 'y', { duration: 0.55, ease: 'power3.out' });
    dotX.current = gsap.quickTo(dot, 'x', { duration: 0.09, ease: 'power2.out' });
    dotY.current = gsap.quickTo(dot, 'y', { duration: 0.09, ease: 'power2.out' });
    gsap.quickTo(lbl, 'x', { duration: 0.55, ease: 'power3.out' });
    gsap.quickTo(lbl, 'y', { duration: 0.55, ease: 'power3.out' });

    const move = (e: PointerEvent) => {
      ringX.current?.(e.clientX);
      ringY.current?.(e.clientY);
      dotX.current?.(e.clientX);
      dotY.current?.(e.clientY);
      gsap.set(lbl, { x: e.clientX, y: e.clientY });
    };

    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      const view = t.closest<HTMLElement>('[data-cursor="view"]');
      if (view) {
        setVariant('view');
        setLabel(view.dataset.cursorLabel || 'drag');
        return;
      }
      if (t.closest('a, button, [data-cursor-magnetic], input, [role="button"]')) {
        setVariant('link');
        setLabel('');
        return;
      }
      setVariant('default');
      setLabel('');
    };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      document.body.removeAttribute('data-cursor');
    };
  }, []);

  return (
    <div className="cursor" ref={root} data-variant={variant} aria-hidden>
      <span className="cursor__ring" />
      <span className="cursor__dot" />
      <span className="cursor__label">{label}</span>
    </div>
  );
}
