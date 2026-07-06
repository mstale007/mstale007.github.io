import { useEffect, useRef, useState } from 'react';

// Returns [ref, inView]. Heavy 3D world motifs mount only when near-viewport
// and can unmount when far, keeping GPU work bounded.
export function useSectionInView<T extends HTMLElement = HTMLDivElement>(
  rootMargin = '40% 0px 40% 0px',
) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin, threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return [ref, inView] as const;
}
