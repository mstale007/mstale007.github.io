import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { frameState } from '../store/frameState';
import { paletteUniforms } from '../three/shared/paletteUniforms';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

/** Smoothly scroll to a hash target (used by nav / side rail). */
export function scrollToId(id: string) {
  const el = document.querySelector(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.1 });
  else (el as HTMLElement).scrollIntoView({ behavior: 'smooth' });
}

// Initializes Lenis smooth scroll, wires it into GSAP's ScrollTrigger, and
// publishes scroll progress to frameState + the global uProgress uniform.
export function useLenis(enabled: boolean) {
  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const limit = doc.scrollHeight - window.innerHeight;
      const p = limit > 0 ? window.scrollY / limit : 0;
      frameState.scrollProgress = p;
      paletteUniforms.uProgress.value = p;
    };

    if (!enabled) {
      // Reduced motion → native scroll, still publish progress for any parallax.
      window.addEventListener('scroll', updateProgress, { passive: true });
      updateProgress();
      return () => window.removeEventListener('scroll', updateProgress);
    }

    lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on('scroll', () => {
      const p = lenis?.progress ?? 0;
      frameState.scrollProgress = p;
      frameState.scrollVelocity = lenis?.velocity ?? 0;
      paletteUniforms.uProgress.value = p;
      ScrollTrigger.update();
    });

    const raf = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis?.destroy();
      lenis = null;
    };
  }, [enabled]);
}
