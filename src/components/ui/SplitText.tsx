import { createElement, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAppStore } from '../../store/useAppStore';

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  text: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  delay?: number;
  stagger?: number;
  /** trigger on scroll (default) or immediately on mount */
  immediate?: boolean;
}

// Word-by-word mask reveal. Each word rides up from behind a clip with a stagger.
export function SplitText({
  text,
  as = 'span',
  className,
  delay = 0,
  stagger = 0.045,
  immediate = false,
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useAppStore((s) => s.reducedMotion);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;
    const inners = el.querySelectorAll<HTMLElement>('.word-inner');
    const anim = gsap.fromTo(
      inners,
      { yPercent: 115 },
      {
        yPercent: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger,
        delay,
        paused: !immediate,
        scrollTrigger: immediate
          ? undefined
          : { trigger: el, start: 'top 88%', once: true },
      },
    );
    if (immediate) anim.play();
    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, [text, delay, stagger, immediate, reducedMotion]);

  const words = text.split(' ');
  return createElement(
    as,
    { ref, className, 'aria-label': text },
    words.map((w, i) => (
      <span
        key={i}
        aria-hidden
        style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top' }}
      >
        <span className="word-inner" style={{ display: 'inline-block', willChange: 'transform' }}>
          {w}
        </span>
        {i < words.length - 1 ? ' ' : ''}
      </span>
    )),
  );
}
