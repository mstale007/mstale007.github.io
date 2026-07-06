import { useEffect } from 'react';
import { usePalette } from '../../context/PaletteProvider';
import { Magnetic } from './Magnetic';
import { playChord } from '../../lib/sound';

// The signature control: re-roll the pop palette live (and it also changes on
// every reload). Press "R" anywhere as a shortcut.
export function PaletteReroll() {
  const { palette, reroll } = usePalette();

  const handle = () => {
    reroll();
    playChord();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'r' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        handle();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Magnetic strength={0.3}>
      <button className="chip-btn no-reroll-tween" onClick={handle} aria-label={`Change colors — current palette ${palette.name}`}>
        <span className="chip-btn__swatches" aria-hidden>
          <i style={{ background: palette.pop[0] }} />
          <i style={{ background: palette.pop[1] }} />
          <i style={{ background: palette.pop[2] }} />
        </span>
        <span>{palette.name}</span>
      </button>
    </Magnetic>
  );
}
