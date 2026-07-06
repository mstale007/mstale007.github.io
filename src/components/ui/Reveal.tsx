import { useEffect, useRef } from 'react';
import type { ReactNode, Ref } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** stagger delay in ms via inline transition-delay */
  delay?: number;
  as?: 'div' | 'li' | 'section' | 'article';
}

// Lightweight in-view reveal (CSS transition driven by an .is-in class).
export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-in');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as as 'div';
  return (
    <Tag
      ref={ref as Ref<HTMLDivElement>}
      className={className}
      data-reveal=""
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
