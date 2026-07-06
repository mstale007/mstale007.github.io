import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';

const WORDS = ['web', 'ml', 'ar/vr', 'systems'];

// Full-screen intro. Holds until fonts are ready + a minimum beat, animating a
// progress bar, then lifts away and unlocks scroll.
export function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const setReady = useAppStore((s) => s.setReady);
  const done = useRef(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-loading', 'true');
    const start = performance.now();
    const MIN = 1300; // ms minimum on screen
    let assetsReady = false;

    const fontsReady = (document as Document & { fonts?: FontFaceSet }).fonts?.ready;
    Promise.resolve(fontsReady).then(() => {
      assetsReady = true;
    });

    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const timeFrac = Math.min(1, elapsed / MIN);
      const target = assetsReady && elapsed >= MIN ? 100 : Math.min(92, timeFrac * 92);
      setProgress((p) => p + (target - p) * 0.12);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const cycle = window.setInterval(() => setWordIndex((i) => (i + 1) % WORDS.length), 300);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(cycle);
    };
  }, []);

  useEffect(() => {
    if (progress > 99.4 && !done.current) {
      done.current = true;
      window.setTimeout(() => {
        document.documentElement.removeAttribute('data-loading');
        setReady(true);
        onDone();
      }, 260);
    }
  }, [progress, onDone, setReady]);

  return (
    <motion.div
      className="loader"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="loader__inner">
        <div className="loader__meta">
          <span>Mihir Tale</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="loader__name">
          <span className="serif italic">{WORDS[wordIndex]}</span>
        </div>
        <div className="loader__bar">
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className="loader__meta">
          <span>Portfolio</span>
          <span>© 2026</span>
        </div>
      </div>
    </motion.div>
  );
}
